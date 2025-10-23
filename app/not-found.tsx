"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Home, ArrowLeft, Star, SearchX } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function NotFound() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 flex items-center justify-center p-4">
      <Card className="max-w-2xl w-full bg-white/10 backdrop-blur-lg border-white/20 shadow-2xl">
        <CardContent className="p-8 md:p-12 text-center">
          {/* Animated 404 */}
          <div className="relative mb-8">
            <h1
              className={`text-9xl md:text-[12rem] font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 transition-all duration-1000 ${
                mounted ? "opacity-100 scale-100" : "opacity-0 scale-95"
              }`}
            >
              404
            </h1>
            <div className="absolute inset-0 flex items-center justify-center">
              <SearchX
                className={`w-16 h-16 md:w-24 md:h-24 text-white/30 transition-all duration-1000 delay-300 ${
                  mounted ? "opacity-100 rotate-0" : "opacity-0 rotate-45"
                }`}
              />
            </div>
          </div>

          {/* Message */}
          <div
            className={`space-y-4 mb-8 transition-all duration-1000 delay-500 ${
              mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white flex items-center justify-center gap-2">
              <Star className="w-8 h-8 text-yellow-400 fill-yellow-400" />
              Page Not Found
              <Star className="w-8 h-8 text-yellow-400 fill-yellow-400" />
            </h2>
            <p className="text-lg md:text-xl text-gray-200">
              Oops! This page seems to have vanished like an unsigned autograph.
            </p>
            <p className="text-md text-gray-300">
              The page you're looking for doesn't exist or has been moved.
            </p>
          </div>

          {/* Call to Action Buttons */}
          <div
            className={`flex flex-col sm:flex-row gap-4 justify-center items-center transition-all duration-1000 delay-700 ${
              mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            <Link href="/">
              <Button
                size="lg"
                className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-semibold px-8 py-6 text-lg shadow-lg hover:shadow-xl transition-all duration-300 group"
              >
                <Home className="mr-2 h-5 w-5 group-hover:scale-110 transition-transform" />
                Go Home
              </Button>
            </Link>
            <Button
              size="lg"
              variant="outline"
              onClick={() => window.history.back()}
              className="border-2 border-white/30 hover:border-white/50 bg-white/10 hover:bg-white/20 text-white font-semibold px-8 py-6 text-lg backdrop-blur transition-all duration-300 group"
            >
              <ArrowLeft className="mr-2 h-5 w-5 group-hover:-translate-x-1 transition-transform" />
              Go Back
            </Button>
          </div>

          {/* Decorative Elements */}
          <div className="mt-12 flex justify-center gap-4 opacity-50">
            <div className="w-2 h-2 rounded-full bg-purple-400 animate-pulse"></div>
            <div className="w-2 h-2 rounded-full bg-pink-400 animate-pulse delay-100"></div>
            <div className="w-2 h-2 rounded-full bg-blue-400 animate-pulse delay-200"></div>
          </div>
        </CardContent>
      </Card>

      {/* Background Decorations */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-purple-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-pink-500/10 rounded-full blur-3xl animate-pulse delay-500"></div>
      </div>
    </div>
  );
}
