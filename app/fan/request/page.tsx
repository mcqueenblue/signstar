"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Clock, CheckCircle, XCircle } from "lucide-react";
import Link from "next/link";
import { mockRequests } from "@/data/mockData";
import type { SignatureRequest } from "@/types";

export default function RequestsPage() {
  const getStatusIcon = (status: SignatureRequest["status"]) => {
    switch (status) {
      case "Pending":
        return <Clock className="h-5 w-5 text-yellow-600" />;
      case "Approved":
        return <CheckCircle className="h-5 w-5 text-green-600" />;
      case "Rejected":
        return <XCircle className="h-5 w-5 text-red-600" />;
    }
  };

  const getStatusColor = (status: SignatureRequest["status"]): string => {
    switch (status) {
      case "Pending":
        return "bg-yellow-100 text-yellow-800";
      case "Approved":
        return "bg-green-100 text-green-800";
      case "Rejected":
        return "bg-red-100 text-red-800";
    }
  };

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
                <Button
                  variant="default"
                  className="bg-purple-600 hover:bg-purple-700"
                >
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
            My Signature Requests
          </h1>
          <p className="text-xl text-purple-100">
            Track the status of your signature requests
          </p>
        </div>
      </section>

      {/* Requests List */}
      <section className="max-w-7xl mx-auto px-6 py-8">
        {mockRequests.length === 0 ? (
          <div className="text-center py-20">
            <div className="max-w-md mx-auto">
              <h2 className="text-2xl font-bold text-black mb-4">
                No requests yet
              </h2>
              <p className="text-gray-600 mb-8">
                Start by requesting a signature from your favorite star!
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
                {mockRequests.length} Request
                {mockRequests.length !== 1 ? "s" : ""}
              </h2>
              <p className="text-gray-600">
                View all your signature requests and their current status
              </p>
            </div>

            <div className="space-y-4">
              {mockRequests.map((request: SignatureRequest) => (
                <Card
                  key={request.id}
                  className="hover:shadow-lg transition-shadow"
                >
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="text-2xl text-black mb-2">
                          {request.starName}
                        </CardTitle>
                        <p className="text-sm text-gray-500">
                          Requested on{" "}
                          {new Date(request.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                      <Badge
                        className={`${getStatusColor(
                          request.status
                        )} flex items-center gap-2 px-3 py-1`}
                      >
                        {getStatusIcon(request.status)}
                        {request.status}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="bg-gray-50 p-4 rounded-lg mb-4">
                      <p className="text-sm font-medium text-black mb-2">
                        Your Message:
                      </p>
                      <p className="text-gray-700 italic">
                        &ldquo;{request.message}&rdquo;
                      </p>
                    </div>

                    {request.status === "Pending" && (
                      <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-200">
                        <p className="text-sm text-yellow-800">
                          <strong>Waiting for response:</strong> Your request is
                          being reviewed by {request.starName}. You will be
                          notified once they respond.
                        </p>
                      </div>
                    )}

                    {request.status === "Approved" && (
                      <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                        <p className="text-sm text-green-800 mb-4">
                          <strong>Signature approved!</strong> Your NFT has been
                          minted and is available in your collection.
                        </p>
                        <Link href="/fan/collection">
                          <Button className="bg-green-600 hover:bg-green-700">
                            View in Collection
                          </Button>
                        </Link>
                      </div>
                    )}

                    {request.status === "Rejected" && (
                      <div className="bg-red-50 p-4 rounded-lg border border-red-200">
                        <p className="text-sm text-red-800">
                          <strong>Request declined:</strong> Unfortunately,{" "}
                          {request.starName} was unable to fulfill this request
                          at this time. Your payment has been refunded.
                        </p>
                      </div>
                    )}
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
