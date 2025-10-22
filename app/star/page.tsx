"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { DollarSign, Clock, Star as StarIcon, TrendingUp } from "lucide-react";
import Link from "next/link";
import { mockStars, mockRequests } from "@/data/mockData";

export default function StarDashboardPage() {
  // Using first star as the logged-in star for demo
  const currentStar = mockStars[0];
  const pendingRequests = mockRequests.filter(
    (r) => r.status === "Pending"
  ).length;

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
              <Link href="/star">
                <Button
                  variant="default"
                  className="bg-purple-600 hover:bg-purple-700"
                >
                  Dashboard
                </Button>
              </Link>
              <Link href="/star/requests">
                <Button variant="ghost" className="text-black relative">
                  Requests
                  {pendingRequests > 0 && (
                    <Badge className="ml-2 bg-red-500 text-white">
                      {pendingRequests}
                    </Badge>
                  )}
                </Button>
              </Link>
              <Link href="/star/settings">
                <Button variant="ghost" className="text-black">
                  Settings
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Header */}
      <section className="bg-gradient-to-r from-purple-600 to-pink-600 text-white py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-6">
            <img
              src={currentStar.photo}
              alt={currentStar.name}
              className="w-24 h-24 rounded-full border-4 border-white object-cover"
            />
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-2">
                Welcome back, {currentStar.name}!
              </h1>
              <p className="text-xl text-purple-100">
                Manage your signature requests and earnings
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Dashboard */}
      <section className="max-w-7xl mx-auto px-6 py-8">
        <h2 className="text-3xl font-bold text-black mb-6">Quick Stats</h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gradient-to-br from-green-50 to-green-100 border-green-200">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-green-900">
                Total Earnings
              </CardTitle>
              <DollarSign className="h-5 w-5 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-green-900">
                ${currentStar.totalEarnings.toLocaleString()}
              </div>
              <p className="text-xs text-green-700 mt-2">
                +12% from last month
              </p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-yellow-50 to-yellow-100 border-yellow-200">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-yellow-900">
                Pending Requests
              </CardTitle>
              <Clock className="h-5 w-5 text-yellow-600" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-yellow-900">
                {pendingRequests}
              </div>
              <p className="text-xs text-yellow-700 mt-2">
                Awaiting your response
              </p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-purple-900">
                Total Signatures
              </CardTitle>
              <StarIcon className="h-5 w-5 text-purple-600" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-purple-900">
                {currentStar.totalSignatures}
              </div>
              <p className="text-xs text-purple-700 mt-2">
                Lifetime signatures created
              </p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-blue-900">
                Current Price
              </CardTitle>
              <TrendingUp className="h-5 w-5 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-blue-900">
                ${currentStar.price}
              </div>
              <p className="text-xs text-blue-700 mt-2">Per signature</p>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl text-black">
                Pending Requests
              </CardTitle>
              <p className="text-gray-600">
                {pendingRequests} fan{pendingRequests !== 1 ? "s" : ""} waiting
                for your signature
              </p>
            </CardHeader>
            <CardContent>
              <Link href="/star/requests">
                <Button className="w-full py-6 text-lg bg-purple-600 hover:bg-purple-700">
                  View All Requests
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-2xl text-black">
                Account Settings
              </CardTitle>
              <p className="text-gray-600">
                Manage your pricing and availability
              </p>
            </CardHeader>
            <CardContent>
              <Link href="/star/settings">
                <Button variant="outline" className="w-full py-6 text-lg">
                  Go to Settings
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>

        {/* Recent Activity */}
        <Card className="mt-6">
          <CardHeader>
            <CardTitle className="text-2xl text-black">
              Recent Activity
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {mockRequests.slice(0, 3).map((request) => (
                <div
                  key={request.id}
                  className="flex items-center justify-between p-4 bg-gray-50 rounded-lg"
                >
                  <div>
                    <p className="font-medium text-black">{request.fanName}</p>
                    <p className="text-sm text-gray-600">
                      {new Date(request.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                  <Badge
                    className={
                      request.status === "Pending"
                        ? "bg-yellow-100 text-yellow-800"
                        : request.status === "Approved"
                        ? "bg-green-100 text-green-800"
                        : "bg-red-100 text-red-800"
                    }
                  >
                    {request.status}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
