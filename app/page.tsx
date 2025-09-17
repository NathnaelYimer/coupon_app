"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import {
  Eye,
  Share2,
  Users,
  TrendingUp,
  Plus,
  BarChart3,
  Settings,
  LogOut,
  Copy,
  Mail,
  MessageCircle,
  QrCode,
  CheckCircle,
  ArrowLeft,
} from "lucide-react"

export default function CouponApp() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [currentView, setCurrentView] = useState("dashboard")

  if (!isLoggedIn) {
    return <LoginPage onLogin={() => setIsLoggedIn(true)} />
  }

  return (
    <div className="min-h-screen bg-background">
      <Header onViewChange={setCurrentView} currentView={currentView} />
      <main className="container mx-auto px-4 py-8">
        {currentView === "dashboard" && <Dashboard onViewChange={setCurrentView} />}
        {currentView === "create" && <CreateCoupon onViewChange={setCurrentView} />}
        {currentView === "share" && <ShareCoupon onViewChange={setCurrentView} />}
        {currentView === "analytics" && <Analytics />}
      </main>
    </div>
  )
}

function LoginPage({ onLogin }: { onLogin: () => void }) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4">
      <div className="w-full max-w-md space-y-8">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-balance">CouponCraft</h1>
          <p className="mt-2 text-muted-foreground text-pretty">
            Digital coupon platform for Ethiopian small businesses
          </p>
        </div>

        <Card className="border-border">
          <CardHeader>
            <CardTitle>Sign in to your account</CardTitle>
            <CardDescription>Enter your credentials to access your coupon dashboard</CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="login" className="w-full">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="login">Login</TabsTrigger>
                <TabsTrigger value="signup">Sign Up</TabsTrigger>
              </TabsList>

              <TabsContent value="login" className="space-y-4 mt-6">
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" placeholder="business@example.com" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="password">Password</Label>
                  <Input id="password" type="password" />
                </div>
                <Button onClick={onLogin} className="w-full">
                  Sign In
                </Button>
              </TabsContent>

              <TabsContent value="signup" className="space-y-4 mt-6">
                <div className="space-y-2">
                  <Label htmlFor="business-name">Business Name</Label>
                  <Input id="business-name" placeholder="Your Coffee Shop" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="signup-email">Email</Label>
                  <Input id="signup-email" type="email" placeholder="owner@yourcoffeeshop.com" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="signup-password">Password</Label>
                  <Input id="signup-password" type="password" />
                </div>
                <Button onClick={onLogin} className="w-full">
                  Create Account
                </Button>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

function Header({ onViewChange, currentView }: { onViewChange: (view: string) => void; currentView: string }) {
  return (
    <header className="border-b border-border bg-card">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-8">
            <h1 className="text-2xl font-bold">CouponCraft</h1>
            <nav className="flex space-x-6">
              <button
                onClick={() => onViewChange("dashboard")}
                className={`text-sm font-medium transition-colors hover:text-primary ${
                  currentView === "dashboard" ? "text-primary" : "text-muted-foreground"
                }`}
              >
                Dashboard
              </button>
              <button
                onClick={() => onViewChange("analytics")}
                className={`text-sm font-medium transition-colors hover:text-primary ${
                  currentView === "analytics" ? "text-primary" : "text-muted-foreground"
                }`}
              >
                Analytics
              </button>
            </nav>
          </div>
          <div className="flex items-center space-x-4">
            <Button
              onClick={() => onViewChange("create")}
              className="bg-primary text-primary-foreground hover:bg-primary/90"
            >
              <Plus className="w-4 h-4 mr-2" />
              Create Coupon
            </Button>
            <Button variant="ghost" size="icon">
              <Settings className="w-4 h-4" />
            </Button>
            <Button variant="ghost" size="icon">
              <LogOut className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </header>
  )
}

function Dashboard({ onViewChange }: { onViewChange: (view: string) => void }) {
  const coupons = [
    {
      id: 1,
      title: "20% Off Coffee",
      description: "Valid for all coffee drinks",
      discount: "20%",
      views: 245,
      redemptions: 18,
      status: "active",
      expiresAt: "Dec 31, 2024",
    },
    {
      id: 2,
      title: "Buy 2 Get 1 Free",
      description: "Pastries and desserts",
      discount: "BOGO",
      views: 156,
      redemptions: 12,
      status: "active",
      expiresAt: "Jan 15, 2025",
    },
    {
      id: 3,
      title: "Student Discount",
      description: "15% off with student ID",
      discount: "15%",
      views: 89,
      redemptions: 7,
      status: "paused",
      expiresAt: "Mar 30, 2025",
    },
  ]

  return (
    <div className="space-y-8">
      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total Coupons</p>
                <p className="text-2xl font-bold">12</p>
              </div>
              <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
                <BarChart3 className="w-4 h-4 text-primary" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total Views</p>
                <p className="text-2xl font-bold">1,247</p>
              </div>
              <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
                <Eye className="w-4 h-4 text-primary" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Redemptions</p>
                <p className="text-2xl font-bold">89</p>
              </div>
              <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
                <Users className="w-4 h-4 text-primary" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Conversion Rate</p>
                <p className="text-2xl font-bold">7.1%</p>
              </div>
              <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-4 h-4 text-primary" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Coupons List */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Your Coupons</CardTitle>
              <CardDescription>Manage and track your digital coupons</CardDescription>
            </div>
            <Button onClick={() => onViewChange("create")}>
              <Plus className="w-4 h-4 mr-2" />
              Create New
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {coupons.map((coupon) => (
              <div key={coupon.id} className="flex items-center justify-between p-4 border border-border rounded-lg">
                <div className="flex-1">
                  <div className="flex items-center space-x-3">
                    <h3 className="font-semibold">{coupon.title}</h3>
                    <Badge variant={coupon.status === "active" ? "default" : "secondary"}>{coupon.status}</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">{coupon.description}</p>
                  <div className="flex items-center space-x-4 mt-2 text-sm text-muted-foreground">
                    <span className="flex items-center">
                      <Eye className="w-3 h-3 mr-1" />
                      {coupon.views} views
                    </span>
                    <span className="flex items-center">
                      <Users className="w-3 h-3 mr-1" />
                      {coupon.redemptions} redeemed
                    </span>
                    <span>Expires: {coupon.expiresAt}</span>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="text-right mr-4">
                    <p className="text-lg font-bold text-primary">{coupon.discount}</p>
                    <p className="text-xs text-muted-foreground">discount</p>
                  </div>
                  <Button variant="outline" size="sm">
                    <Share2 className="w-3 h-3 mr-1" />
                    Share
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

function CreateCoupon({ onViewChange }: { onViewChange: (view: string) => void }) {
  const [step, setStep] = useState(1)
  const [couponData, setCouponData] = useState({
    title: "",
    description: "",
    discountType: "percentage",
    discountValue: "",
    validFrom: "",
    validUntil: "",
    maxUses: "",
    businessType: "cafe",
  })

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-balance">Create New Coupon</h1>
        <p className="text-muted-foreground mt-2 text-pretty">Design a compelling offer for your customers</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Step {step} of 3</CardTitle>
          <div className="w-full bg-muted rounded-full h-2">
            <div
              className="bg-primary h-2 rounded-full transition-all duration-300"
              style={{ width: `${(step / 3) * 100}%` }}
            />
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          {step === 1 && (
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="title">Coupon Title</Label>
                <Input
                  id="title"
                  placeholder="e.g., 20% Off All Coffee Drinks"
                  value={couponData.title}
                  onChange={(e) => setCouponData({ ...couponData, title: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Input
                  id="description"
                  placeholder="Valid for all coffee drinks, excluding specialty items"
                  value={couponData.description}
                  onChange={(e) => setCouponData({ ...couponData, description: e.target.value })}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Discount Type</Label>
                  <select
                    className="w-full p-2 border border-border rounded-md bg-background"
                    value={couponData.discountType}
                    onChange={(e) => setCouponData({ ...couponData, discountType: e.target.value })}
                  >
                    <option value="percentage">Percentage (%)</option>
                    <option value="fixed">Fixed Amount (ETB)</option>
                    <option value="bogo">Buy One Get One</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="discount-value">Discount Value</Label>
                  <Input
                    id="discount-value"
                    placeholder={couponData.discountType === "percentage" ? "20" : "50"}
                    value={couponData.discountValue}
                    onChange={(e) => setCouponData({ ...couponData, discountValue: e.target.value })}
                  />
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="valid-from">Valid From</Label>
                  <Input
                    id="valid-from"
                    type="date"
                    value={couponData.validFrom}
                    onChange={(e) => setCouponData({ ...couponData, validFrom: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="valid-until">Valid Until</Label>
                  <Input
                    id="valid-until"
                    type="date"
                    value={couponData.validUntil}
                    onChange={(e) => setCouponData({ ...couponData, validUntil: e.target.value })}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="max-uses">Maximum Uses (Optional)</Label>
                <Input
                  id="max-uses"
                  type="number"
                  placeholder="Leave empty for unlimited"
                  value={couponData.maxUses}
                  onChange={(e) => setCouponData({ ...couponData, maxUses: e.target.value })}
                />
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6">
              <div className="text-center">
                <h3 className="text-lg font-semibold mb-4">Preview Your Coupon</h3>
              </div>
              <Card className="border-2 border-primary/20 bg-gradient-to-br from-primary/5 to-primary/10">
                <CardContent className="p-6 text-center">
                  <div className="mb-4">
                    <div className="text-xs text-muted-foreground mb-2">YOUR BUSINESS NAME</div>
                    <h2 className="text-2xl font-bold text-primary mb-2">{couponData.title || "Your Coupon Title"}</h2>
                    <p className="text-muted-foreground mb-4">{couponData.description || "Coupon description"}</p>
                  </div>
                  <div className="text-4xl font-bold text-primary mb-4 py-4 border-y border-primary/20">
                    {couponData.discountType === "percentage" && `${couponData.discountValue}% OFF`}
                    {couponData.discountType === "fixed" && `${couponData.discountValue} ETB OFF`}
                    {couponData.discountType === "bogo" && "BUY 1 GET 1 FREE"}
                  </div>
                  <div className="space-y-2 text-sm text-muted-foreground">
                    <p>
                      Valid: {couponData.validFrom} - {couponData.validUntil}
                    </p>
                    {couponData.maxUses && <p>Limited to {couponData.maxUses} uses</p>}
                    <p className="text-xs">Show this coupon at checkout</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          <div className="flex justify-between pt-6">
            <Button variant="outline" onClick={() => (step > 1 ? setStep(step - 1) : onViewChange("dashboard"))}>
              {step === 1 ? "Cancel" : "Previous"}
            </Button>
            <Button
              onClick={() => {
                if (step < 3) {
                  setStep(step + 1)
                } else {
                  onViewChange("share")
                }
              }}
            >
              {step === 3 ? "Create & Share" : "Next"}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

function ShareCoupon({ onViewChange }: { onViewChange: (view: string) => void }) {
  const [copied, setCopied] = useState(false)
  const [shareMethod, setShareMethod] = useState("link")

  const couponUrl = "https://couponcraft.app/redeem/abc123"

  const handleCopy = () => {
    navigator.clipboard.writeText(couponUrl)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <div className="flex items-center space-x-4">
        <Button variant="ghost" size="icon" onClick={() => onViewChange("dashboard")}>
          <ArrowLeft className="w-4 h-4" />
        </Button>
        <div>
          <h1 className="text-3xl font-bold text-balance">Share Your Coupon</h1>
          <p className="text-muted-foreground mt-2 text-pretty">Choose how to distribute your coupon to customers</p>
        </div>
      </div>

      {/* Success Message */}
      <Card className="border-primary/20 bg-primary/5">
        <CardContent className="p-6">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center">
              <CheckCircle className="w-4 h-4 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold text-primary">Coupon Created Successfully!</h3>
              <p className="text-sm text-muted-foreground">Your coupon is now live and ready to share</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Share Methods */}
      <Card>
        <CardHeader>
          <CardTitle>Distribution Options</CardTitle>
          <CardDescription>Choose the best way to reach your customers</CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs value={shareMethod} onValueChange={setShareMethod} className="w-full">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="link">Link</TabsTrigger>
              <TabsTrigger value="email">Email</TabsTrigger>
              <TabsTrigger value="whatsapp">WhatsApp</TabsTrigger>
              <TabsTrigger value="qr">QR Code</TabsTrigger>
            </TabsList>

            <TabsContent value="link" className="space-y-4 mt-6">
              <div className="space-y-2">
                <Label>Shareable Link</Label>
                <div className="flex space-x-2">
                  <Input value={couponUrl} readOnly className="flex-1" />
                  <Button onClick={handleCopy} variant="outline">
                    {copied ? <CheckCircle className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  </Button>
                </div>
                <p className="text-sm text-muted-foreground">
                  Copy this link and share it anywhere - social media, website, or direct messages
                </p>
              </div>
            </TabsContent>

            <TabsContent value="email" className="space-y-4 mt-6">
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email-list">Customer Email List</Label>
                  <textarea
                    id="email-list"
                    className="w-full p-3 border border-border rounded-md bg-background min-h-[100px]"
                    placeholder="Enter customer emails, one per line:\ncustomer1@example.com\ncustomer2@example.com"
                  />
                </div>
                <Button className="w-full">
                  <Mail className="w-4 h-4 mr-2" />
                  Send Email Campaign
                </Button>
                <p className="text-sm text-muted-foreground">
                  We'll send a beautifully designed email with your coupon to all customers
                </p>
              </div>
            </TabsContent>

            <TabsContent value="whatsapp" className="space-y-4 mt-6">
              <div className="space-y-4">
                <div className="p-4 border border-border rounded-lg bg-muted/50">
                  <p className="text-sm font-medium mb-2">WhatsApp Message Template:</p>
                  <p className="text-sm text-muted-foreground">
                    "🎉 Special offer just for you! Get 20% off all coffee drinks at [Your Business]. Click here to
                    claim: {couponUrl} Valid until Dec 31, 2024. Don't miss out!"
                  </p>
                </div>
                <Button
                  className="w-full"
                  onClick={() =>
                    window.open(
                      `https://wa.me/?text=${encodeURIComponent(`🎉 Special offer! Check out this coupon: ${couponUrl}`)}`,
                    )
                  }
                >
                  <MessageCircle className="w-4 h-4 mr-2" />
                  Share on WhatsApp
                </Button>
                <p className="text-sm text-muted-foreground">
                  Opens WhatsApp with a pre-written message you can send to your customers
                </p>
              </div>
            </TabsContent>

            <TabsContent value="qr" className="space-y-4 mt-6">
              <div className="space-y-4">
                <div className="flex justify-center">
                  <div className="w-48 h-48 bg-muted border border-border rounded-lg flex items-center justify-center">
                    <QrCode className="w-16 h-16 text-muted-foreground" />
                  </div>
                </div>
                <div className="text-center space-y-2">
                  <Button variant="outline">Download QR Code</Button>
                  <p className="text-sm text-muted-foreground">
                    Print this QR code on flyers, posters, or display it in your store
                  </p>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {/* Smart Suggestions - Differentiating Feature */}
      <Card className="border-primary/20">
        <CardHeader>
          <div className="flex items-center space-x-2">
            <div className="w-6 h-6 bg-primary/20 rounded-full flex items-center justify-center">
              <TrendingUp className="w-3 h-3 text-primary" />
            </div>
            <CardTitle className="text-lg">Smart Suggestions</CardTitle>
          </div>
          <CardDescription>AI-powered recommendations to maximize your coupon's impact</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="p-3 border border-border rounded-lg">
              <h4 className="font-medium text-sm">📱 Best Time to Share</h4>
              <p className="text-sm text-muted-foreground">
                Share on Tuesday-Thursday, 10 AM - 2 PM for highest engagement
              </p>
            </div>
            <div className="p-3 border border-border rounded-lg">
              <h4 className="font-medium text-sm">🎯 Target Audience</h4>
              <p className="text-sm text-muted-foreground">
                Coffee discounts perform 40% better with morning commuters and students
              </p>
            </div>
            <div className="p-3 border border-border rounded-lg">
              <h4 className="font-medium text-sm">💡 Boost Strategy</h4>
              <p className="text-sm text-muted-foreground">
                Add urgency: "Limited time - only 3 days left!" increases redemption by 25%
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-center">
        <Button onClick={() => onViewChange("dashboard")} size="lg">
          Return to Dashboard
        </Button>
      </div>
    </div>
  )
}

function Analytics() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-balance">Analytics Dashboard</h1>
        <p className="text-muted-foreground mt-2 text-pretty">Track your coupon performance and customer engagement</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium">Total Revenue Impact</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12,450 ETB</div>
            <p className="text-xs text-muted-foreground">+20.1% from last month</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium">Customer Acquisition</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">47</div>
            <p className="text-xs text-muted-foreground">New customers via coupons</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium">Best Performing Coupon</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-lg font-bold">20% Off Coffee</div>
            <p className="text-xs text-muted-foreground">89 redemptions this month</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Coupon Performance</CardTitle>
          <CardDescription>Detailed breakdown of your coupon metrics</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[
              { name: "20% Off Coffee", views: 245, redemptions: 18, rate: "7.3%" },
              { name: "Buy 2 Get 1 Free", views: 156, redemptions: 12, rate: "7.7%" },
              { name: "Student Discount", views: 89, redemptions: 7, rate: "7.9%" },
            ].map((item, index) => (
              <div key={index} className="flex items-center justify-between p-4 border border-border rounded-lg">
                <div>
                  <h4 className="font-medium">{item.name}</h4>
                  <p className="text-sm text-muted-foreground">
                    {item.views} views • {item.redemptions} redemptions
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-primary">{item.rate}</p>
                  <p className="text-xs text-muted-foreground">conversion rate</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
