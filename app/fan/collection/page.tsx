"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Download, ExternalLink } from "lucide-react";
import Link from "next/link";
import { mockNFTCollection } from "@/data/mockData";
import type { NFTSignature } from "@/types";

export default function CollectionPage() {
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
                <Button
                  variant="default"
                  className="bg-purple-600 hover:bg-purple-700"
                >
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

      {/* Header */}
      <section className="bg-gradient-to-r from-purple-600 to-pink-600 text-white py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            My NFT Collection
          </h1>
          <p className="text-xl text-purple-100">
            Your verified signatures from the stars you admire
          </p>
        </div>
      </section>

      {/* Collection Grid */}
      <section className="max-w-7xl mx-auto px-6 py-8">
        {mockNFTCollection.length === 0 ? (
          <div className="text-center py-20">
            <div className="max-w-md mx-auto">
              <h2 className="text-2xl font-bold text-black mb-4">
                Your collection is empty
              </h2>
              <p className="text-gray-600 mb-8">
                Start collecting signatures from your favorite stars! Browse our
                verified athletes, musicians, and esports champions.
              </p>
              <Link href="/fan">
                <Button className="bg-purple-600 hover:bg-purple-700">
                  Browse Stars
                </Button>
              </Link>
            </div>
          </div>
        ) : (
          <>
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-black mb-2">
                {mockNFTCollection.length} Signature
                {mockNFTCollection.length !== 1 ? "s" : ""} Collected
              </h2>
              <p className="text-gray-600">
                Each signature is a unique NFT verified on the blockchain
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {mockNFTCollection.map((nft: NFTSignature) => (
                <Card
                  key={nft.id}
                  className="hover:shadow-xl transition-shadow overflow-hidden"
                >
                  <CardContent className="p-0">
                    <div className="relative h-64 bg-gradient-to-br from-purple-500 to-pink-500">
                      <img
                        src={nft.starPhoto}
                        alt={nft.starName}
                        className="w-full h-full object-cover"
                      />
                      <Badge className="absolute top-4 right-4 bg-white text-black">
                        NFT
                      </Badge>
                    </div>

                    <div className="p-6">
                      <h3 className="text-2xl font-bold text-black mb-2">
                        {nft.starName}
                      </h3>

                      <div className="bg-gray-100 p-4 rounded-lg mb-4">
                        <p className="text-sm text-gray-600 mb-2">
                          Personal Message
                        </p>
                        <p className="text-black italic">
                          &ldquo;{nft.message}&rdquo;
                        </p>
                      </div>

                      <div className="bg-purple-50 p-4 rounded-lg mb-4">
                        <p className="text-sm text-gray-600 mb-2">
                          Digital Signature
                        </p>
                        <div className="h-24 bg-white rounded border-2 border-purple-200 flex items-center justify-center">
                          <span className="text-3xl font-signature text-purple-600">
                            {nft.starName}
                          </span>
                        </div>
                      </div>

                      <div className="text-sm text-gray-500 mb-4">
                        <p>
                          Minted: {new Date(nft.mintedAt).toLocaleDateString()}
                        </p>
                        <p>Token ID: #{nft.id}</p>
                      </div>

                      <div className="flex gap-2">
                        <Button variant="outline" className="flex-1">
                          <Download className="h-4 w-4 mr-2" />
                          Download
                        </Button>
                        <Button variant="outline" className="flex-1">
                          <ExternalLink className="h-4 w-4 mr-2" />
                          View on Chain
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </>
        )}
      </section>
    </div>
  );
}
