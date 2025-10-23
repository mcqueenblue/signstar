"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { ArrowLeft, Star, TrendingUp, CheckCircle, X } from "lucide-react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { mockStars } from "@/data/mockData";

export default function StarProfilePage() {
  const params = useParams();
  const router = useRouter();
  const starId: string = params.id as string;
  const star = mockStars.find((s) => s.id === starId);

  const [message, setMessage] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [showSuccessDialog, setShowSuccessDialog] = useState<boolean>(false);

  if (!star) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-black mb-4">Star not found</h2>
          <Link href="/fan">
            <Button className="bg-purple-600 hover:bg-purple-700">
              Back to Browse
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  const handleSubmitRequest = async (): Promise<void> => {
    if (!message.trim()) {
      return;
    }

    setIsSubmitting(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));

    setIsSubmitting(false);
    setShowSuccessDialog(true);
  };

  const handleCloseDialog = (): void => {
    setShowSuccessDialog(false);
    setMessage("");
  };

  const handleGoToRequests = (): void => {
    setShowSuccessDialog(false);
    router.push("/fan/request");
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
              <Link href="/fan/request">
                <Button variant="ghost" className="text-black">
                  My Requests
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-6xl mx-auto px-6 py-8">
        <Link href="/fan">
          <Button variant="ghost" className="mb-6">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Browse
          </Button>
        </Link>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Star Info */}
          <div>
            <Card className="overflow-hidden">
              <CardContent className="p-0">
                <div className="relative h-96 bg-gradient-to-br from-purple-500 to-pink-500">
                  <img
                    src={star.photo}
                    alt={star.name}
                    className="w-full h-full object-cover"
                  />
                  <Badge className="absolute top-4 right-4 bg-white text-black text-lg px-4 py-2">
                    {star.category}
                  </Badge>
                  {!star.isActive && (
                    <Badge className="absolute top-4 left-4 bg-red-500 text-white text-lg px-4 py-2">
                      Not Accepting Requests
                    </Badge>
                  )}
                </div>
                <div className="p-6">
                  <h1 className="text-4xl font-bold text-black mb-4">
                    {star.name}
                  </h1>
                  <p className="text-lg text-gray-600 mb-6">{star.bio}</p>

                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="bg-purple-50 p-4 rounded-lg">
                      <div className="flex items-center gap-2 mb-2">
                        <Star className="h-5 w-5 text-purple-600" />
                        <span className="text-sm text-gray-600">
                          Total Signatures
                        </span>
                      </div>
                      <p className="text-2xl font-bold text-black">
                        {star.totalSignatures}
                      </p>
                    </div>
                    <div className="bg-purple-50 p-4 rounded-lg">
                      <div className="flex items-center gap-2 mb-2">
                        <TrendingUp className="h-5 w-5 text-purple-600" />
                        <span className="text-sm text-gray-600">
                          Total Earned
                        </span>
                      </div>
                      <p className="text-2xl font-bold text-black">
                        ${star.totalEarnings.toLocaleString()}
                      </p>
                    </div>
                  </div>

                  <div className="bg-gray-100 p-4 rounded-lg">
                    <p className="text-sm text-gray-600 mb-1">
                      Signature Price
                    </p>
                    <p className="text-3xl font-bold text-purple-600">
                      ${star.price}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Request Form */}
          <div>
            <Card>
              <CardHeader>
                <CardTitle className="text-3xl text-black">
                  Request a Signature
                </CardTitle>
                <p className="text-gray-600">
                  Send a personal message to {star.name} with your signature
                  request
                </p>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-black mb-2">
                    Your Personal Message
                  </label>
                  <Textarea
                    value={message}
                    onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) =>
                      setMessage(e.target.value)
                    }
                    placeholder="Tell them why you admire them, share a story, or explain what their work means to you..."
                    rows={8}
                    className="text-base"
                    disabled={!star.isActive}
                  />
                  <p className="text-sm text-gray-500 mt-2">
                    {message.length} / 500 characters
                  </p>
                </div>

                <div className="bg-purple-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-black mb-2">
                    What happens next?
                  </h4>
                  <ul className="space-y-2 text-sm text-gray-600">
                    <li className="flex items-start">
                      <span className="text-purple-600 mr-2">1.</span>
                      <span>Your request is sent to {star.name}</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-purple-600 mr-2">2.</span>
                      <span>They review and create your signature</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-purple-600 mr-2">3.</span>
                      <span>
                        You receive your NFT signature in your collection
                      </span>
                    </li>
                  </ul>
                </div>

                <Button
                  onClick={handleSubmitRequest}
                  disabled={!star.isActive || isSubmitting || !message.trim()}
                  className="w-full py-6 text-lg bg-purple-600 hover:bg-purple-700"
                >
                  {isSubmitting
                    ? "Sending Request..."
                    : `Request Signature - $${star.price}`}
                </Button>

                {!star.isActive && (
                  <p className="text-center text-red-600 font-medium">
                    This star is not currently accepting signature requests
                  </p>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Success Dialog */}
      <Dialog open={showSuccessDialog} onOpenChange={setShowSuccessDialog}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-2xl text-center justify-center">
              <CheckCircle className="h-8 w-8 text-green-500" />
              Request Sent Successfully!
            </DialogTitle>
          </DialogHeader>
          <div className="py-6 text-center">
            <p className="text-lg text-gray-600 mb-4">
              Your signature request has been sent to{" "}
              <span className="font-semibold text-purple-600">
                {star?.name}
              </span>
            </p>
            <p className="text-sm text-gray-500">
              You'll be notified when they review and create your signature.
              Check your requests page for updates.
            </p>
          </div>
          <DialogFooter className="flex flex-col sm:flex-row gap-2 sm:gap-0">
            <Button
              variant="outline"
              onClick={handleCloseDialog}
              className="w-full sm:w-auto"
            >
              <X className="mr-2 h-4 w-4" />
              Close
            </Button>
            <Button
              onClick={handleGoToRequests}
              className="w-full sm:w-auto bg-purple-600 hover:bg-purple-700"
            >
              Go to My Requests
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
