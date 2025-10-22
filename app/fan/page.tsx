"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Search, Filter } from "lucide-react";
import Link from "next/link";
import { mockStars } from "@/data/mockData";
import type { Star } from "@/types";

export default function FanHomePage() {
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const categories: string[] = ["All", "Sports", "Music", "E-sports"];

  const filteredStars: Star[] = mockStars.filter((star: Star) => {
    const matchesSearch: boolean = star.name
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    const matchesCategory: boolean =
      selectedCategory === "All" || star.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-10 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <Link href="/">
              <h1 className="text-2xl font-bold text-black">SignStar</h1>
            </Link>
            <div className="flex gap-4">
              <Link href="/fan">
                <Button variant="ghost" className="text-black">
                  Browse Stars
                </Button>
              </Link>
              <Link href="/fan/collection">
                <Button variant="ghost" className="text-black">
                  My Collection
                </Button>
              </Link>
              <Link href="/fan/requests">
                <Button variant="ghost" className="text-black">
                  My Requests
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-purple-600 to-pink-600 text-white py-16 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Discover Your Favorite Stars
          </h1>
          <p className="text-xl text-purple-100">
            Browse verified athletes, musicians, and esports champions
          </p>
        </div>
      </section>

      {/* Search and Filters */}
      <section className="max-w-7xl mx-auto px-6 py-8">
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
            <Input
              type="text"
              placeholder="Search stars by name..."
              value={searchQuery}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                setSearchQuery(e.target.value)
              }
              className="pl-10 py-6 text-lg"
            />
          </div>
          <div className="flex gap-2">
            <Filter className="h-6 w-6 text-gray-500 self-center" />
            {categories.map((category: string) => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                onClick={() => setSelectedCategory(category)}
                className={
                  selectedCategory === category
                    ? "bg-purple-600 hover:bg-purple-700"
                    : ""
                }
              >
                {category}
              </Button>
            ))}
          </div>
        </div>

        {/* Stars Grid */}
        {filteredStars.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-xl text-gray-500">
              No stars found matching your criteria.
            </p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredStars.map((star: Star) => (
              <Card
                key={star.id}
                className="hover:shadow-xl transition-shadow overflow-hidden"
              >
                <CardContent className="p-0">
                  <div className="relative h-64 bg-gradient-to-br from-purple-500 to-pink-500">
                    <img
                      src={star.photo}
                      alt={star.name}
                      className="w-full h-full object-cover"
                    />
                    <Badge className="absolute top-4 right-4 bg-white text-black">
                      {star.category}
                    </Badge>
                    {!star.isActive && (
                      <Badge className="absolute top-4 left-4 bg-red-500 text-white">
                        Unavailable
                      </Badge>
                    )}
                  </div>
                  <div className="p-6">
                    <h3 className="text-2xl font-bold text-black mb-2">
                      {star.name}
                    </h3>
                    <p className="text-gray-600 mb-4 line-clamp-2">
                      {star.bio}
                    </p>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-gray-500">Starting from</p>
                        <p className="text-2xl font-bold text-purple-600">
                          ${star.price}
                        </p>
                      </div>
                      <Link href={`/fan/star/${star.id}`}>
                        <Button
                          className="bg-purple-600 hover:bg-purple-700"
                          disabled={!star.isActive}
                        >
                          {star.isActive ? "View Profile" : "Not Available"}
                        </Button>
                      </Link>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
