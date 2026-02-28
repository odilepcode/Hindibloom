import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await auth();

    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const lessonId = params.id;

    // Fetch lesson with cards and items
    const lesson = await prisma.lesson.findUnique({
      where: { id: lessonId },
      include: {
        cards: {
          include: {
            item: true,
          },
          orderBy: { order: "asc" },
        },
      },
    });

    if (!lesson) {
      return NextResponse.json({ error: "Lesson not found" }, { status: 404 });
    }

    // Transform cards to include item data
    const cardsData = lesson.cards.map((card) => ({
      id: card.id,
      cardType: card.cardType,
      order: card.order,
      promptEn: card.promptEn,
      promptDevanagari: card.promptDev,
      item: {
        id: card.item.id,
        devanagari: card.item.devanagari,
        transliteration: card.item.transliteration,
        meaning: card.item.meaning,
        audioUrl: card.item.audioUrl,
      },
      options: card.options,
    }));

    return NextResponse.json({
      id: lesson.id,
      title: lesson.title,
      description: lesson.description,
      level: lesson.level,
      cards: cardsData,
    });
  } catch (error) {
    console.error("Error fetching lesson:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
