"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import Link from "next/link";
import { mockStars } from "@/data/mockData";
import { toast } from "sonner";

export default function StarSettingsPage() {
  const currentStar = mockStars[0];
  const [price, setPrice] = useState<string>(currentStar.price.toString());
  const [isActive, setIsActive] = useState<boolean>(currentStar.isActive);
  const [isSaving, setIsSaving] = useState<boolean>(false);

  const handleSaveSettings = async (): Promise<void> => {
    setIsSaving(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));

    toast.success("Settings saved successfully!");
    setIsSaving(false);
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
              <Link href="/star">
                <Button variant="ghost" className="text-black">
                  Dashboard
                </Button>
              </Link>
              <Link href="/star/requests">
                <Button variant="ghost" className="text-black">
                  Requests
                </Button>
              </Link>
              <Link href="/star/settings">
                <Button
                  variant="default"
                  className="bg-purple-600 hover:bg-purple-700"
                >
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
            Account Settings
          </h1>
          <p className="text-xl text-purple-100">
            Manage your pricing and availability
          </p>
        </div>
      </section>

      {/* Settings Form */}
      <section className="max-w-3xl mx-auto px-6 py-8">
        <Card>
          <CardHeader>
            <CardTitle className="text-3xl text-black">
              Profile Settings
            </CardTitle>
            <p className="text-gray-600">
              Control how fans can interact with you
            </p>
          </CardHeader>
          <CardContent className="space-y-8">
            {/* Price Setting */}
            <div className="space-y-4">
              <div>
                <Label
                  htmlFor="price"
                  className="text-lg font-semibold text-black"
                >
                  Signature Price (USD)
                </Label>
                <p className="text-sm text-gray-600 mb-3">
                  Set how much fans will pay for your digital signature
                </p>
              </div>
              <div className="relative">
                <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-2xl text-gray-500">
                  $
                </span>
                <Input
                  id="price"
                  type="number"
                  min="1"
                  value={price}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                    setPrice(e.target.value)
                  }
                  className="pl-10 text-2xl py-6"
                />
              </div>
              <div className="bg-purple-50 p-4 rounded-lg">
                <p className="text-sm text-purple-900">
                  <strong>Your earnings:</strong> $
                  {(parseFloat(price) * 0.85).toFixed(2)} per signature (after
                  15% platform fee)
                </p>
              </div>
            </div>

            {/* Availability Toggle */}
            <div className="space-y-4 pt-6 border-t">
              <div>
                <Label
                  htmlFor="availability"
                  className="text-lg font-semibold text-black"
                >
                  Accepting Requests
                </Label>
                <p className="text-sm text-gray-600 mb-4">
                  Toggle whether you are currently accepting new signature
                  requests
                </p>
              </div>
              <div className="flex items-center justify-between bg-gray-50 p-6 rounded-lg">
                <div>
                  <p className="font-medium text-black text-lg">
                    {isActive ? "Currently Active" : "Currently Inactive"}
                  </p>
                  <p className="text-sm text-gray-600">
                    {isActive
                      ? "Fans can request signatures from you"
                      : "New signature requests are paused"}
                  </p>
                </div>
                <Switch
                  id="availability"
                  checked={isActive}
                  onCheckedChange={setIsActive}
                  className="data-[state=checked]:bg-purple-600"
                />
              </div>
            </div>

            {/* Profile Info */}
            <div className="space-y-4 pt-6 border-t">
              <div>
                <Label className="text-lg font-semibold text-black">
                  Profile Information
                </Label>
                <p className="text-sm text-gray-600 mb-4">
                  Your public profile details
                </p>
              </div>
              <div className="bg-gray-50 p-6 rounded-lg space-y-4">
                <div>
                  <p className="text-sm text-gray-600">Name</p>
                  <p className="text-lg font-medium text-black">
                    {currentStar.name}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Category</p>
                  <p className="text-lg font-medium text-black">
                    {currentStar.category}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Bio</p>
                  <p className="text-black">{currentStar.bio}</p>
                </div>
              </div>
            </div>

            {/* Stats */}
            <div className="space-y-4 pt-6 border-t">
              <div>
                <Label className="text-lg font-semibold text-black">
                  Your Stats
                </Label>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-green-50 p-4 rounded-lg">
                  <p className="text-sm text-green-900">Total Earnings</p>
                  <p className="text-2xl font-bold text-green-900">
                    ${currentStar.totalEarnings.toLocaleString()}
                  </p>
                </div>
                <div className="bg-purple-50 p-4 rounded-lg">
                  <p className="text-sm text-purple-900">Total Signatures</p>
                  <p className="text-2xl font-bold text-purple-900">
                    {currentStar.totalSignatures}
                  </p>
                </div>
              </div>
            </div>

            {/* Save Button */}
            <div className="pt-6">
              <Button
                onClick={handleSaveSettings}
                disabled={isSaving}
                className="w-full py-6 text-lg bg-purple-600 hover:bg-purple-700"
              >
                {isSaving ? "Saving..." : "Save Settings"}
              </Button>
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
