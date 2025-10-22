"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Star,
  Shield,
  Heart,
  TrendingUp,
  UserCheck,
  Wallet,
} from "lucide-react";
import Link from "next/link";
import { mockStars } from "@/data/mockData";
import { useState, useEffect } from "react";
import { sdk } from "@farcaster/miniapp-sdk";

export default function LandingPage() {
  useEffect(() => {
    const initializeFarcaster = async () => {
      try {
        await new Promise((resolve) => setTimeout(resolve, 100));
        if (document.readyState !== "complete") {
          await new Promise((resolve) => {
            if (document.readyState === "complete") {
              resolve(void 0);
            } else {
              window.addEventListener("load", () => resolve(void 0), {
                once: true,
              });
            }
          });
        }

        await sdk.actions.ready();
        console.log(
          "Farcaster SDK initialized successfully - app fully loaded"
        );
      } catch (error) {
        console.error("Failed to initialize Farcaster SDK:", error);
        setTimeout(async () => {
          try {
            await sdk.actions.ready();
            console.log("Farcaster SDK initialized on retry");
          } catch (retryError) {
            console.error("Farcaster SDK retry failed:", retryError);
          }
        }, 1000);
      }
    };
    initializeFarcaster();
  }, []);
  const [currentSlide, setCurrentSlide] = useState<number>(0);
  const featuredStars = mockStars.slice(0, 6);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev: number) => (prev + 1) % featuredStars.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [featuredStars.length]);

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=1600&h=900&fit=crop')] bg-cover bg-center opacity-20"></div>
        <div className="relative z-10 text-center px-6 max-w-5xl">
          <Badge className="mb-6 text-lg px-4 py-2 bg-purple-600 hover:bg-purple-700">
            100% Verified NFT Signatures
          </Badge>
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            Get a Verified Digital Signature from Your Idol
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-10 max-w-3xl mx-auto">
            Connect with your favorite athletes, musicians, and esports stars.
            Own authentic, blockchain-verified autographs as unique NFTs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/fan">
              <Button
                size="lg"
                className="text-lg px-8 py-6 bg-purple-600 hover:bg-purple-700"
              >
                <Star className="mr-2 h-5 w-5" />
                Explore Stars
              </Button>
            </Link>
            <Link href="/star">
              <Button
                size="lg"
                variant="outline"
                className="text-lg px-8 py-6 bg-white text-purple-900 hover:bg-gray-100"
              >
                <TrendingUp className="mr-2 h-5 w-5" />
                Join as a Star
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center text-black mb-4">
            How It Works
          </h2>
          <p className="text-xl text-gray-600 text-center mb-16">
            Get your verified signature in three simple steps
          </p>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-2 hover:shadow-xl transition-shadow">
              <CardContent className="pt-8 text-center">
                <div className="w-20 h-20 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <UserCheck className="h-10 w-10 text-purple-600" />
                </div>
                <h3 className="text-2xl font-bold text-black mb-4">
                  1. Choose & Request
                </h3>
                <p className="text-gray-600 text-lg">
                  Browse through our verified stars, select your idol, and write
                  a personal message with your signature request.
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 hover:shadow-xl transition-shadow">
              <CardContent className="pt-8 text-center">
                <div className="w-20 h-20 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Star className="h-10 w-10 text-purple-600" />
                </div>
                <h3 className="text-2xl font-bold text-black mb-4">
                  2. Star Signs It
                </h3>
                <p className="text-gray-600 text-lg">
                  Your idol receives the request and provides their authentic
                  digital signature using our secure platform.
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 hover:shadow-xl transition-shadow">
              <CardContent className="pt-8 text-center">
                <div className="w-20 h-20 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Wallet className="h-10 w-10 text-purple-600" />
                </div>
                <h3 className="text-2xl font-bold text-black mb-4">
                  3. Receive Your NFT
                </h3>
                <p className="text-gray-600 text-lg">
                  The signed autograph is delivered as a unique,
                  blockchain-verified NFT directly to your digital wallet.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Featured Stars Carousel */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center text-black mb-4">
            Featured Stars
          </h2>
          <p className="text-xl text-gray-600 text-center mb-16">
            Connect with verified athletes, musicians, and esports champions
          </p>

          <div className="relative overflow-hidden">
            <div
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${currentSlide * 100}%)` }}
            >
              {featuredStars.map((star) => (
                <div key={star.id} className="w-full flex-shrink-0 px-4">
                  <Card className="max-w-md mx-auto hover:shadow-2xl transition-shadow">
                    <CardContent className="p-0">
                      <div className="relative h-80 bg-gradient-to-br from-purple-500 to-pink-500">
                        <img
                          src={star.photo}
                          alt={star.name}
                          className="w-full h-full object-cover"
                        />
                        <Badge className="absolute top-4 right-4 bg-white text-black">
                          {star.category}
                        </Badge>
                      </div>
                      <div className="p-6">
                        <h3 className="text-2xl font-bold text-black mb-2">
                          {star.name}
                        </h3>
                        <p className="text-gray-600 mb-4">{star.bio}</p>
                        <div className="flex items-center justify-between">
                          <span className="text-lg font-semibold text-purple-600">
                            From ${star.price}
                          </span>
                          <Link href={`/fan/star/${star.id}`}>
                            <Button className="bg-purple-600 hover:bg-purple-700">
                              View Profile
                            </Button>
                          </Link>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>

            {/* Carousel Indicators */}
            <div className="flex justify-center gap-2 mt-8">
              {featuredStars.map((_, index: number) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`w-3 h-3 rounded-full transition-colors ${
                    index === currentSlide ? "bg-purple-600" : "bg-gray-300"
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Why SignStar */}
      <section className="py-20 px-6 bg-gradient-to-br from-purple-50 to-pink-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center text-black mb-16">
            Why SignStar?
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-24 h-24 bg-purple-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <Shield className="h-12 w-12 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-black mb-4">
                100% Verified
              </h3>
              <p className="text-gray-700 text-lg">
                Every signature is an NFT stored on the blockchain. No more
                fakes, no more doubts. Only authentic autographs from your
                idols.
              </p>
            </div>

            <div className="text-center">
              <div className="w-24 h-24 bg-purple-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <Heart className="h-12 w-12 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-black mb-4">
                Personal & Exclusive
              </h3>
              <p className="text-gray-700 text-lg">
                Receive a personal message directly from your idol. Each
                signature is unique and created just for you.
              </p>
            </div>

            <div className="text-center">
              <div className="w-24 h-24 bg-purple-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <TrendingUp className="h-12 w-12 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-black mb-4">
                Support Your Idol
              </h3>
              <p className="text-gray-700 text-lg">
                A fair new income stream for creators and athletes. Support them
                directly while getting something truly special.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* For Stars & Agents */}
      <section className="py-20 px-6 bg-slate-900 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <Star className="h-16 w-16 text-purple-400 mx-auto mb-6" />
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            For Stars & Agents
          </h2>
          <p className="text-xl md:text-2xl text-gray-300 mb-8">
            Monetize your fanbase. No logistics. Full control over your price
            and availability.
          </p>
          <ul className="text-left max-w-2xl mx-auto space-y-4 mb-10 text-lg">
            <li className="flex items-start">
              <span className="text-purple-400 mr-3">✓</span>
              <span>Set your own pricing and availability</span>
            </li>
            <li className="flex items-start">
              <span className="text-purple-400 mr-3">✓</span>
              <span>No physical products or shipping hassles</span>
            </li>
            <li className="flex items-start">
              <span className="text-purple-400 mr-3">✓</span>
              <span>Direct connection with your most dedicated fans</span>
            </li>
            <li className="flex items-start">
              <span className="text-purple-400 mr-3">✓</span>
              <span>Blockchain verification protects your brand</span>
            </li>
            <li className="flex items-start">
              <span className="text-purple-400 mr-3">✓</span>
              <span>Receive payments instantly in crypto or fiat</span>
            </li>
          </ul>
          <Link href="/star">
            <Button
              size="lg"
              className="text-lg px-8 py-6 bg-purple-600 hover:bg-purple-700"
            >
              Start Earning Today
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 text-gray-400 py-12 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-center md:text-left">
              <h3 className="text-2xl font-bold text-white mb-2">SignStar</h3>
              <p className="text-gray-400">
                Verified signatures from your idols
              </p>
            </div>
            <div className="flex gap-6">
              <a href="#" className="hover:text-white transition-colors">
                Twitter
              </a>
              <a href="#" className="hover:text-white transition-colors">
                Instagram
              </a>
              <a href="#" className="hover:text-white transition-colors">
                Discord
              </a>
              <a
                href="mailto:contact@signstar.com"
                className="hover:text-white transition-colors"
              >
                Contact
              </a>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-gray-800 text-center">
            <p>&copy; 2024 SignStar. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
