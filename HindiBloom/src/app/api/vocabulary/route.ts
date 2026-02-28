import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";

/**
 * GET /api/vocabulary
 * Search and filter vocabulary items
 */
export async function GET(request: NextRequest) {
  try {
    const session = await auth();

    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const searchParams = request.nextUrl.searchParams;
    const query = searchParams.get("q") || "";
    const tag = searchParams.get("tag") || "";
    const page = parseInt(searchParams.get("page") || "1");
    const limit = 20;
    const skip = (page - 1) * limit;

    // Build where clause
    const whereClause: any = {};

    if (query) {
      whereClause.OR = [
        { devanagari: { contains: query, mode: "insensitive" } },
        { transliteration: { contains: query, mode: "insensitive" } },
        { meaning: { contains: query, mode: "insensitive" } },
      ];
    }

    if (tag) {
      whereClause.tags = { has: tag };
    }

    // Fetch paginated items
    const [items, total] = await Promise.all([
      prisma.item.findMany({
        where: whereClause,
        take: limit,
        skip,
        orderBy: { difficulty: "asc" },
      }),
      prisma.item.count({ where: whereClause }),
    ]);

    // Get available tags for display
    const allItems = await prisma.item.findMany();
    const allTags = new Set<string>();
    allItems.forEach((item) => {
      item.tags.forEach((t) => allTags.add(t));
    });

    return NextResponse.json({
      items: items.map((item) => ({
        id: item.id,
        devanagari: item.devanagari,
        transliteration: item.transliteration,
        meaning: item.meaning,
        audioUrl: item.audioUrl,
        tags: item.tags,
        difficulty: item.difficulty,
      })),
      total,
      page,
      pages: Math.ceil(total / limit),
      allTags: Array.from(allTags).sort(),
    });
  } catch (error) {
    console.error("Error fetching vocabulary:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
