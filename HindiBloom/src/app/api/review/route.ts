import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";

/**
 * GET /api/review
 * Returns items due for review (spaced repetition queue) for the current user
 */
export async function GET(request: NextRequest) {
  try {
    const session = await auth();

    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const userId = session.user.id;

    // Get all review states due for review
    const dueItems = await prisma.reviewState.findMany({
      where: {
        userId,
        dueAt: {
          lte: new Date(),
        },
      },
      include: {
        item: true,
      },
      orderBy: { dueAt: "asc" },
      take: 20, // Limit to 20 items per session
    });

    const items = dueItems.map((state) => ({
      reviewStateId: state.id,
      itemId: state.item.id,
      devanagari: state.item.devanagari,
      transliteration: state.item.transliteration,
      meaning: state.item.meaning,
      audioUrl: state.item.audioUrl,
      dueAt: state.dueAt,
      ease: state.ease,
      interval: state.intervalDays,
    }));

    return NextResponse.json({
      items,
      totalDue: dueItems.length,
    });
  } catch (error) {
    console.error("Error fetching review items:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

/**
 * POST /api/review
 * Records a review attempt and updates the SM-2 state
 */
export async function POST(request: NextRequest) {
  try {
    const session = await auth();

    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const userId = session.user.id;
    const body = await request.json();
    const {
      reviewStateId,
      itemId,
      quality, // "again" | "hard" | "good" | "easy"
      userResponse,
      exerciseType,
      errorCategory,
    } = body;

    // Validate input
    if (!reviewStateId || !itemId || !quality) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    // Fetch current review state
    const reviewState = await prisma.reviewState.findUnique({
      where: { id: reviewStateId },
      include: { item: true },
    });

    if (!reviewState || reviewState.userId !== userId) {
      return NextResponse.json(
        { error: "Review state not found" },
        { status: 404 }
      );
    }

    // Import SRS utility
    const { mapResponseToQuality, calculateNextSMState, calculateNextDueDate } = await import("@/lib/srs");

    // Calculate SM-2 update
    const qualityScore = mapResponseToQuality(quality as any);
    const currentState = {
      ease: reviewState.ease,
      interval: reviewState.intervalDays,
      repetitions: reviewState.reviewCount,
      lapses: reviewState.lapses,
    };

    const nextState = calculateNextSMState(currentState, qualityScore);
    const nextDue = calculateNextDueDate(nextState.interval);

    // Update review state
    const updated = await prisma.reviewState.update({
      where: { id: reviewStateId },
      data: {
        ease: nextState.ease,
        intervalDays: nextState.interval,
        dueAt: nextDue,
        lapses: nextState.lapses,
        reviewCount: {
          increment: 1,
        },
        lastReviewedAt: new Date(),
      },
    });

    // Log the attempt
    await prisma.attemptLog.create({
      data: {
        userId,
        itemId,
        userResponse: userResponse || "",
        isCorrect: qualityScore >= 3,
        errorCategory: errorCategory || null,
        exerciseType: exerciseType || "review",
      },
    });

    return NextResponse.json({
      success: true,
      nextState: {
        ease: updated.ease,
        interval: updated.intervalDays,
        dueAt: updated.dueAt,
      },
    });
  } catch (error) {
    console.error("Error recording review:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
