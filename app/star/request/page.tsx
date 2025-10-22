"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { CheckCircle, XCircle } from "lucide-react";
import Link from "next/link";
import { mockRequests } from "@/data/mockData";
import type { SignatureRequest } from "@/types";
import SignatureCanvas from "@/components/SignatureCanvas";
import { toast } from "sonner";

export default function StarRequestsPage() {
  const [requests, setRequests] = useState<SignatureRequest[]>(mockRequests);
  const [selectedRequest, setSelectedRequest] =
    useState<SignatureRequest | null>(null);
  const [isSignatureModalOpen, setIsSignatureModalOpen] =
    useState<boolean>(false);

  const handleApproveClick = (request: SignatureRequest): void => {
    setSelectedRequest(request);
    setIsSignatureModalOpen(true);
  };

  const handleSaveSignature = (signatureDataUrl: string): void => {
    if (!selectedRequest) return;

    // Update the request with signature
    setRequests(
      requests.map((r: SignatureRequest) =>
        r.id === selectedRequest.id
          ? { ...r, status: "Approved" as const, signatureDataUrl }
          : r
      )
    );

    toast.success("Signature created and sent to fan!");
    setIsSignatureModalOpen(false);
    setSelectedRequest(null);
  };

  const handleReject = (requestId: string): void => {
    setRequests(
      requests.map((r: SignatureRequest) =>
        r.id === requestId ? { ...r, status: "Rejected" as const } : r
      )
    );
    toast.error("Request rejected and fan has been notified");
  };

  const pendingRequests = requests.filter(
    (r: SignatureRequest) => r.status === "Pending"
  );
  const completedRequests = requests.filter(
    (r: SignatureRequest) => r.status !== "Pending"
  );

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
                <Button variant="ghost" className="text-black">
                  Dashboard
                </Button>
              </Link>
              <Link href="/star/requests">
                <Button
                  variant="default"
                  className="bg-purple-600 hover:bg-purple-700 relative"
                >
                  Requests
                  {pendingRequests.length > 0 && (
                    <Badge className="ml-2 bg-red-500 text-white">
                      {pendingRequests.length}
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
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Signature Requests
          </h1>
          <p className="text-xl text-purple-100">
            Review and respond to fan signature requests
          </p>
        </div>
      </section>

      {/* Requests Queue */}
      <section className="max-w-7xl mx-auto px-6 py-8">
        {/* Pending Requests */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-black mb-6">
            Pending Requests ({pendingRequests.length})
          </h2>

          {pendingRequests.length === 0 ? (
            <Card>
              <CardContent className="py-12 text-center">
                <p className="text-xl text-gray-500">
                  No pending requests at the moment
                </p>
                <p className="text-gray-400 mt-2">
                  Check back later for new fan requests
                </p>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-4">
              {pendingRequests.map((request: SignatureRequest) => (
                <Card
                  key={request.id}
                  className="hover:shadow-lg transition-shadow"
                >
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="text-2xl text-black mb-2">
                          {request.fanName}
                        </CardTitle>
                        <p className="text-sm text-gray-500">
                          Requested on{" "}
                          {new Date(request.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                      <Badge className="bg-yellow-100 text-yellow-800">
                        Pending
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="bg-purple-50 p-4 rounded-lg mb-6 border-l-4 border-purple-600">
                      <p className="text-sm font-medium text-black mb-2">
                        Fan Message:
                      </p>
                      <p className="text-gray-700 italic text-lg">
                        &ldquo;{request.message}&rdquo;
                      </p>
                    </div>

                    <div className="flex gap-3">
                      <Button
                        onClick={() => handleApproveClick(request)}
                        className="flex-1 bg-green-600 hover:bg-green-700 py-6"
                      >
                        <CheckCircle className="h-5 w-5 mr-2" />
                        Approve & Sign
                      </Button>
                      <Button
                        onClick={() => handleReject(request.id)}
                        variant="outline"
                        className="flex-1 border-red-300 text-red-600 hover:bg-red-50 py-6"
                      >
                        <XCircle className="h-5 w-5 mr-2" />
                        Reject Request
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>

        {/* Completed Requests */}
        {completedRequests.length > 0 && (
          <div>
            <h2 className="text-3xl font-bold text-black mb-6">
              Completed Requests ({completedRequests.length})
            </h2>

            <div className="space-y-4">
              {completedRequests.map((request: SignatureRequest) => (
                <Card key={request.id} className="opacity-75">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="text-xl text-black mb-1">
                          {request.fanName}
                        </CardTitle>
                        <p className="text-sm text-gray-500">
                          Requested on{" "}
                          {new Date(request.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                      <Badge
                        className={
                          request.status === "Approved"
                            ? "bg-green-100 text-green-800"
                            : "bg-red-100 text-red-800"
                        }
                      >
                        {request.status}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <p className="text-sm text-gray-600 italic">
                        &ldquo;{request.message}&rdquo;
                      </p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Signature Modal */}
      <Dialog
        open={isSignatureModalOpen}
        onOpenChange={setIsSignatureModalOpen}
      >
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle className="text-3xl text-black">
              Create Digital Signature
            </DialogTitle>
            {selectedRequest && (
              <p className="text-gray-600">
                For {selectedRequest.fanName}: &ldquo;{selectedRequest.message}
                &rdquo;
              </p>
            )}
          </DialogHeader>
          <SignatureCanvas
            onSave={handleSaveSignature}
            onCancel={() => {
              setIsSignatureModalOpen(false);
              setSelectedRequest(null);
            }}
          />
        </DialogContent>
      </Dialog>
    </div>
  );
}
