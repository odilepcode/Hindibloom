"use client";

import { useSession } from "next-auth/react";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState, Suspense } from "react";
import { ContentDisplay } from "@/components/ContentDisplay";
import { DisplayToggle } from "@/components/DisplayToggle";
import { Button } from "@/components/Button";
import { Card, CardContent } from "@/components/Card";
import type { DisplayMode } from "@/types";

interface VocabItem {
  id: string;
  devanagari: string;
  transliteration: string;
  meaning: string;
  audioUrl?: string;
  tags: string[];
  difficulty: number;
}

interface VocabResponse {
  items: VocabItem[];
  total: number;
  page: number;
  pages: number;
  allTags: string[];
}

function VocabularyContent() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const searchParams = useSearchParams();

  const [displayMode, setDisplayMode] = useState<DisplayMode>("both");
  const [data, setData] = useState<VocabResponse | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState(
    searchParams.get("q") || ""
  );
  const [selectedTag, setSelectedTag] = useState(searchParams.get("tag") || "");
  const [currentPage, setCurrentPage] = useState(
    parseInt(searchParams.get("page") || "1")
  );

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/");
      return;
    }

    if (status === "authenticated") {
      fetchVocabulary();
    }
  }, [status, router, searchQuery, selectedTag, currentPage]);

  const fetchVocabulary = async () => {
    try {
      const params = new URLSearchParams();
      if (searchQuery) params.append("q", searchQuery);
      if (selectedTag) params.append("tag", selectedTag);
      params.append("page", currentPage.toString());

      const response = await fetch(`/api/vocabulary?${params}`);
      if (!response.ok) throw new Error("Failed to fetch vocabulary");
      const result = await response.json();
      setData(result);
    } catch (error) {
      console.error("Error fetching vocabulary:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setCurrentPage(1);
  };

  const handleTagClick = (tag: string) => {
    setSelectedTag(selectedTag === tag ? "" : tag);
    setCurrentPage(1);
  };

  if (status === "loading" || isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p>Loading vocabulary...</p>
      </div>
    );
  }

  if (!session || !data) {
    return null;
  }

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-5xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-4xl font-bold text-gray-900">Vocabulary</h1>
            <p className="text-gray-600">
              Browse {data.total} words and phrases
            </p>
          </div>
          <DisplayToggle value={displayMode} onChange={setDisplayMode} />
        </div>

        {/* Search and Filters */}
        <Card>
          <CardContent className="pt-6">
            <form onSubmit={handleSearch} className="space-y-4">
              {/* Search Input */}
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Search in Hindi or English..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                />
                <Button type="submit">Search</Button>
              </div>

              {/* Tags Filter */}
              {data.allTags.length > 0 && (
                <div>
                  <p className="text-sm font-medium text-gray-700 mb-2">
                    Filter by category:
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {data.allTags.map((tag) => (
                      <button
                        key={tag}
                        onClick={() => handleTagClick(tag)}
                        className={`px-3 py-1 rounded-full text-sm transition-colors ${
                          selectedTag === tag
                            ? "bg-indigo-600 text-white"
                            : "bg-gray-200 text-gray-800 hover:bg-gray-300"
                        }`}
                      >
                        {tag}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </form>
          </CardContent>
        </Card>

        {/* Vocabulary Items */}
        {data.items.length > 0 ? (
          <div className="space-y-4">
            {data.items.map((item) => (
              <Card key={item.id}>
                <CardContent className="pt-6">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="space-y-2 mb-4">
                        {displayMode === "devanagari" && (
                          <p className="text-3xl font-bold text-indigo-900">
                            {item.devanagari}
                          </p>
                        )}
                        {displayMode === "transliteration" && (
                          <p className="text-3xl font-bold text-indigo-600">
                            {item.transliteration}
                          </p>
                        )}
                        {displayMode === "both" && (
                          <div className="space-y-1">
                            <p className="text-3xl font-bold text-indigo-900">
                              {item.devanagari}
                            </p>
                            <p className="text-xl text-indigo-600">
                              {item.transliteration}
                            </p>
                          </div>
                        )}
                      </div>

                      <p className="text-lg text-gray-700 font-medium mb-3">
                        {item.meaning}
                      </p>

                      {item.tags.length > 0 && (
                        <div className="flex flex-wrap gap-1 mb-3">
                          {item.tags.map((tag) => (
                            <span
                              key={tag}
                              className="text-xs bg-gray-200 text-gray-700 px-2 py-1 rounded"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    {item.audioUrl && (
                      <audio
                        controls
                        src={item.audioUrl}
                        className="h-10"
                      />
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}

            {/* Pagination */}
            {data.pages > 1 && (
              <div className="flex justify-center gap-2">
                <Button
                  variant="outline"
                  onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                  disabled={currentPage === 1}
                >
                  ← Previous
                </Button>
                <div className="px-4 py-2 flex items-center gap-2">
                  {Array.from({ length: data.pages }).map((_, i) => (
                    <button
                      key={i + 1}
                      onClick={() => setCurrentPage(i + 1)}
                      className={`w-10 h-10 rounded-lg transition-colors ${
                        currentPage === i + 1
                          ? "bg-indigo-600 text-white"
                          : "bg-gray-200 text-gray-800 hover:bg-gray-300"
                      }`}
                    >
                      {i + 1}
                    </button>
                  ))}
                </div>
                <Button
                  variant="outline"
                  onClick={() =>
                    setCurrentPage(Math.min(data.pages, currentPage + 1))
                  }
                  disabled={currentPage === data.pages}
                >
                  Next →
                </Button>
              </div>
            )}
          </div>
        ) : (
          <Card className="text-center p-12">
            <p className="text-gray-600 mb-4">
              No vocabulary items found. Try a different search.
            </p>
            <Button
              variant="outline"
              onClick={() => {
                setSearchQuery("");
                setSelectedTag("");
                setCurrentPage(1);
              }}
            >
              Clear Filters
            </Button>
          </Card>
        )}
      </div>
    </div>
  );
}

export default function VocabularyPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center">
          <p>Loading...</p>
        </div>
      }
    >
      <VocabularyContent />
    </Suspense>
  );
}
