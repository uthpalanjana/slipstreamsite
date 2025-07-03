import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
  QrCode,
  Shield,
  Clock,
  CheckCircle,
  ArrowRight,
  Users,
  ShoppingCart,
  Lock,
  Package,
  Smartphone,
  Recycle,
  Scan,
} from "lucide-react"
import Image from "next/image"
import Link from "next/link"

export default function Component() {
  return (
    <div className="flex flex-col min-h-screen bg-black text-white">
      {/* Header */}
      <header className="px-4 lg:px-6 h-16 flex items-center border-b border-gray-800 bg-black sticky top-0 z-50">
        <Link href="/" className="flex items-center justify-center gap-3">
          <div className="rounded-lg p-1.5 flex items-center justify-center text-black bg-black px-0 py-0 h-10 w-8">
            <Image src="/slipstream-logo.png" alt="Slipstream Logo" width={20} height={20} className="w-5 h-5" />
          </div>
          <span className="text-xl font-semibold text-white">Slipstream</span>
        </Link>
        <nav className="ml-auto flex gap-6">
          <Link href="#how-it-works" className="text-sm font-medium text-gray-300 hover:text-white transition-colors">
            How It Works
          </Link>
          <Link href="#benefits" className="text-sm font-medium text-gray-300 hover:text-white transition-colors">
            Benefits
          </Link>
          <Link href="#setup" className="text-sm font-medium text-gray-300 hover:text-white transition-colors">
            Setup
          </Link>
          <Link href="#contact" className="text-sm font-medium text-gray-300 hover:text-white transition-colors">
            Get Started
          </Link>
        </nav>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="w-full py-20 md:py-32">
          <div className="container px-4 md:px-6">
            <div className="grid gap-12 lg:grid-cols-[1fr_500px] items-center">
              <div className="flex flex-col justify-center space-y-8">
                <div className="space-y-6">
                  <Badge className="w-fit bg-purple-600 text-white border border-purple-400 shadow-lg shadow-purple-500/25 px-4 py-2">
                    <Shield className="w-4 h-4 mr-2 text-purple-200" />
                    Security Meets Convenience
                  </Badge>
                  <h1 className="text-5xl font-bold tracking-tight sm:text-6xl text-white">
                    Secure Self-Checkout <span className="text-gray-400">Without Compromise</span>
                  </h1>
                  <p className="max-w-[600px] text-gray-300 text-xl leading-relaxed">
                    Customers scan item QR codes and pay via your Shopify store. At checkout, our smart detacher
                    verifies payment to remove tags, and the bagger confirms weights and seals items automatically
                    —secure, seamless, and fast.
                  </p>
                </div>
                <div className="flex flex-col gap-4 min-[400px]:flex-row">
                  <Button
                    size="lg"
                    className="bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white px-8 py-4 text-lg font-medium shadow-lg shadow-purple-500/25 border border-purple-400"
                  >
                    See Live Demo
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                  <Button
                    variant="outline"
                    size="lg"
                    className="border-purple-400 hover:bg-purple-900/20 text-white px-8 py-4 text-lg bg-transparent shadow-lg shadow-purple-500/10"
                  >
                    Quick Setup Guide
                  </Button>
                </div>

                {/* Trust indicators */}
                <div className="flex items-center gap-8 pt-4">
                  <div className="flex items-center gap-2">
                    <Shield className="w-4 h-4 text-purple-400" />
                    <span className="text-sm text-gray-300">Bulletproof security</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-purple-400" />
                    <span className="text-sm text-gray-300">Ultimate convenience</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-center">
                <div className="relative">
                  <div className="relative bg-gray-900 rounded-2xl shadow-2xl p-8 border border-purple-400 shadow-purple-500/25">
                    <Image
                      src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/ChatGPT%20Image%20Jul%203%2C%202025%2C%2012_09_56%20AM-ptp1l3kcswTRWjOaJ6cLYhpHBWmQoT.png"
                      width="450"
                      height="400"
                      alt="Slipstream Automated Checkout System - Futuristic Neon Wireframe"
                      className="rounded-xl"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* How It Works Section */}
        <section id="how-it-works" className="w-full py-20 bg-gray-900">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center mb-16">
              <Badge className="bg-purple-600 text-white border border-purple-400 shadow-lg shadow-purple-500/25 px-4 py-2">
                <Shield className="w-4 h-4 mr-2 text-purple-200" />
                Intelligent Security System
              </Badge>
              <h2 className="text-4xl font-bold text-white">How Our System Works</h2>
              <p className="max-w-[700px] text-gray-300 text-lg">
                Two smart components work together: the detacher verifies payment for individual items, and the bagger
                confirms weights and seals everything securely.
              </p>
            </div>

            <div className="grid gap-8 md:grid-cols-3 max-w-6xl mx-auto">
              {/* Step 1 */}
              <Card className="bg-gray-800 border-gray-700 p-8 text-center">
                <div className="w-16 h-16 bg-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-6 border border-purple-400 shadow-lg shadow-purple-500/25">
                  <QrCode className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-3">Scan QR & Pay on Phone</h3>
                <p className="text-gray-300 mb-4">
                  Customers scan product QR codes to build their cart and complete payment directly on their mobile
                  device through your Shopify checkout.
                </p>
                <div className="flex items-center justify-center gap-2 text-sm text-gray-400">
                  <Smartphone className="w-4 h-4" />
                  <span>No app required</span>
                </div>
              </Card>

              {/* Step 2 */}
              <Card className="bg-gray-800 border-gray-700 p-8 text-center">
                <div className="w-16 h-16 bg-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-6 border border-purple-400 shadow-lg shadow-purple-500/25">
                  <Lock className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-3">Smart Detacher Verification</h3>
                <p className="text-gray-300 mb-4">
                  Our intelligent detacher component verifies payment for each individual item using unique Slipstream
                  IDs, allowing safe security tag removal only for paid items.
                </p>
                <div className="flex items-center justify-center gap-2 text-sm text-gray-400">
                  <Shield className="w-4 h-4" />
                  <span>Individual item verification</span>
                </div>
              </Card>

              {/* Step 3 */}
              <Card className="bg-gray-800 border-gray-700 p-8 text-center">
                <div className="w-16 h-16 bg-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-6 border border-purple-400 shadow-lg shadow-purple-500/25">
                  <Package className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-3">Automated Bagger System</h3>
                <p className="text-gray-300 mb-4">
                  The bagger component verifies item weights against your Shopify data, then seals everything in your
                  existing delivery polybags once all items are confirmed.
                </p>
                <div className="flex items-center justify-center gap-2 text-sm text-gray-400">
                  <Shield className="w-4 h-4" />
                  <span>Dual verification system</span>
                </div>
              </Card>
            </div>

            {/* Process Flow */}
            <div className="mt-16 bg-black rounded-2xl p-8 border border-purple-400 shadow-lg shadow-purple-500/25">
              <h3 className="text-2xl font-bold text-white text-center mb-8">Complete Customer Journey</h3>
              <div className="flex items-center justify-between max-w-4xl mx-auto">
                <div className="text-center">
                  <div className="w-12 h-12 bg-purple-600 rounded-xl flex items-center justify-center mb-3 border border-purple-400 shadow-lg shadow-purple-500/25">
                    <Smartphone className="w-6 h-6 text-white" />
                  </div>
                  <p className="text-sm font-medium text-white">Mobile Checkout</p>
                  <p className="text-xs text-gray-400">QR scan & pay</p>
                </div>
                <div className="flex-1 h-0.5 bg-purple-400 mx-4 shadow-sm shadow-purple-500/50"></div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-purple-600 rounded-xl flex items-center justify-center mb-3 border border-purple-400 shadow-lg shadow-purple-500/25">
                    <Lock className="w-6 h-6 text-white" />
                  </div>
                  <p className="text-sm font-medium text-white">ID Verification</p>
                  <p className="text-xs text-gray-400">Individual items</p>
                </div>
                <div className="flex-1 h-0.5 bg-purple-400 mx-4 shadow-sm shadow-purple-500/50"></div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-purple-600 rounded-xl flex items-center justify-center mb-3 border border-purple-400 shadow-lg shadow-purple-500/25">
                    <Package className="w-6 h-6 text-white" />
                  </div>
                  <p className="text-sm font-medium text-white">Secure Bag</p>
                  <p className="text-xs text-gray-400">Walk out confident</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section id="benefits" className="w-full py-20 bg-black">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center mb-16">
              <h2 className="text-4xl font-bold text-white">Why Choose Slipstream</h2>
              <p className="max-w-[600px] text-gray-300 text-lg">
                Individual item tracking meets mobile convenience for the ultimate checkout experience.
              </p>
            </div>

            {/* Value Props */}
            <div className="grid gap-8 md:grid-cols-2 max-w-6xl mx-auto mb-16">
              <Card className="bg-gray-900 border-gray-800 p-8">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-purple-600 rounded-xl flex items-center justify-center flex-shrink-0 border border-purple-400 shadow-lg shadow-purple-500/25">
                    <Smartphone className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-white mb-3">True Mobile Checkout</h3>
                    <p className="text-gray-300 mb-4">
                      Customers scan QR codes and complete payment entirely on their phone. No apps to download, no
                      kiosks to use, just their mobile browser.
                    </p>
                    <ul className="space-y-2 text-sm text-gray-400">
                      <li className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-purple-400" />
                        <span>Works on any smartphone</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-purple-400" />
                        <span>No app installation required</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-purple-400" />
                        <span>Familiar Shopify checkout</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </Card>

              <Card className="bg-gray-900 border-gray-800 p-8">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-purple-600 rounded-xl flex items-center justify-center flex-shrink-0 border border-purple-400 shadow-lg shadow-purple-500/25">
                    <Shield className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-white mb-3">Individual Item Security</h3>
                    <p className="text-gray-300 mb-4">
                      Every single item gets a unique Slipstream ID, not just product types. This enables precise
                      tracking and bulletproof theft prevention.
                    </p>
                    <ul className="space-y-2 text-sm text-gray-400">
                      <li className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-purple-400" />
                        <span>Unique ID per item, not per SKU</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-purple-400" />
                        <span>Payment-locked detachers</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-purple-400" />
                        <span>Real-time weight verification</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </Card>

              <Card className="bg-gray-900 border-gray-800 p-8">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-purple-600 rounded-xl flex items-center justify-center flex-shrink-0 border border-purple-400 shadow-lg shadow-purple-500/25">
                    <Recycle className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-white mb-3">Use Your Existing Bags</h3>
                    <p className="text-gray-300 mb-4">
                      No need for special bags or additional inventory. Our system works with the same polybags you
                      already use for deliveries.
                    </p>
                    <ul className="space-y-2 text-sm text-gray-400">
                      <li className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-purple-400" />
                        <span>Same delivery polybags</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-purple-400" />
                        <span>No additional inventory costs</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-purple-400" />
                        <span>Consistent brand experience</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </Card>

              <Card className="bg-gray-900 border-gray-800 p-8">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-purple-600 rounded-xl flex items-center justify-center flex-shrink-0 border border-purple-400 shadow-lg shadow-purple-500/25">
                    <Clock className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-white mb-3">Efficient 30-Second Process</h3>
                    <p className="text-gray-300 mb-4">
                      From detaching security tags to sealed bag, the entire process takes about 30 seconds. Fast enough
                      to eliminate lines, thorough enough to prevent theft.
                    </p>
                    <ul className="space-y-2 text-sm text-gray-400">
                      <li className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-purple-400" />
                        <span>Quick tag removal process</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-purple-400" />
                        <span>Automated weight verification</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-purple-400" />
                        <span>Instant bag sealing</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </section>

        {/* Setup Section */}
        <section id="setup" className="w-full py-20 bg-gray-900">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center mb-16">
              <Badge className="bg-purple-600 text-white border border-purple-400 shadow-lg shadow-purple-500/25 px-4 py-2">
                <Scan className="w-4 h-4 mr-2 text-purple-200" />
                Simple Integration
              </Badge>
              <h2 className="text-4xl font-bold text-white">Easy Shopify Setup</h2>
              <p className="max-w-[700px] text-gray-300 text-lg">
                Get your store running with Slipstream in under 3 hours. We provide everything you need.
              </p>
            </div>

            <div className="max-w-4xl mx-auto">
              <Card className="bg-black border border-purple-400 shadow-lg shadow-purple-500/25 p-8 mb-8">
                <h3 className="text-2xl font-bold text-white mb-6 text-center">Simple Setup Process</h3>
                <div className="grid gap-6 md:grid-cols-2">
                  <div className="text-center">
                    <div className="w-12 h-12 bg-purple-600 rounded-xl flex items-center justify-center mx-auto mb-4 border border-purple-400 shadow-lg shadow-purple-500/25">
                      <span className="text-white font-bold">1</span>
                    </div>
                    <h4 className="font-semibold text-white mb-2">Tag Items During Security Tagging</h4>
                    <p className="text-gray-300 text-sm">
                      When you attach security tags, simply scan the Slipstream tag with our provided device. Each item
                      gets a unique ID - no extra time needed.
                    </p>
                  </div>
                  <div className="text-center">
                    <div className="w-12 h-12 bg-purple-600 rounded-xl flex items-center justify-center mx-auto mb-4 border border-purple-400 shadow-lg shadow-purple-500/25">
                      <span className="text-white font-bold">2</span>
                    </div>
                    <h4 className="font-semibold text-white mb-2">Add Product Weights to Shopify</h4>
                    <p className="text-gray-300 text-sm">
                      Update your product weights on Shopify. One-time setup per SKU.
                    </p>
                  </div>
                </div>
              </Card>

              <div className="grid gap-8 md:grid-cols-2">
                <Card className="bg-gray-800 border-gray-700 p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <Scan className="w-6 h-6 text-purple-400" />
                    <h3 className="text-lg font-semibold text-white">Individual Item Tracking</h3>
                  </div>
                  <ul className="space-y-3 text-gray-300">
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-purple-400 flex-shrink-0" />
                      <span>Every item gets unique Slipstream ID</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-purple-400 flex-shrink-0" />
                      <span>Scanning device included with setup</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-purple-400 flex-shrink-0" />
                      <span>No separate tagging process needed</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-purple-400 flex-shrink-0" />
                      <span>Precise theft prevention</span>
                    </li>
                  </ul>
                </Card>

                <Card className="bg-gray-800 border-gray-700 p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <ShoppingCart className="w-6 h-6 text-purple-400" />
                    <h3 className="text-lg font-semibold text-white">Shopify Integration Benefits</h3>
                  </div>
                  <ul className="space-y-3 text-gray-300">
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-purple-400 flex-shrink-0" />
                      <span>Mobile checkout through Shopify</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-purple-400 flex-shrink-0" />
                      <span>Uses your existing payment processor</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-purple-400 flex-shrink-0" />
                      <span>Real-time inventory sync</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-purple-400 flex-shrink-0" />
                      <span>All data in your dashboard</span>
                    </li>
                  </ul>
                </Card>
              </div>

              <Card className="bg-black border border-purple-400 shadow-lg shadow-purple-500/25 p-6 mt-8">
                <div className="flex items-center gap-3 mb-4">
                  <Clock className="w-6 h-6 text-purple-400" />
                  <h3 className="text-lg font-semibold text-white">What's Included</h3>
                </div>
                <div className="grid gap-4 md:grid-cols-2 text-gray-300">
                  <ul className="space-y-2">
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-purple-400 flex-shrink-0" />
                      <span>Slipstream ID tags</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-purple-400 flex-shrink-0" />
                      <span>Scanning device for tagging</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-purple-400 flex-shrink-0" />
                      <span>Smart detacher hardware</span>
                    </li>
                  </ul>
                  <ul className="space-y-2">
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-purple-400 flex-shrink-0" />
                      <span>Automated bagging system</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-purple-400 flex-shrink-0" />
                      <span>Staff training (2 hours)</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-purple-400 flex-shrink-0" />
                      <span>24/7 technical support</span>
                    </li>
                  </ul>
                </div>
              </Card>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="w-full py-20 bg-white text-black">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-8 text-center">
              <h2 className="text-4xl font-bold text-black">Ready for Secure Self-Checkout?</h2>
              <p className="max-w-[600px] text-gray-600 text-lg">
                Join the future of retail with bulletproof security and ultimate convenience. Setup in 24 hours.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 w-full max-w-md">
                <Input
                  type="email"
                  placeholder="Enter your email"
                  className="border-gray-300 text-black placeholder:text-gray-500"
                />
                <Button className="bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white px-8 font-medium shadow-lg shadow-purple-500/25">
                  Get Demo
                </Button>
              </div>
              <p className="text-xs text-gray-500">Free demo • Shopify integration • Live in 24 hours</p>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="w-full py-20 bg-black">
          <div className="container px-4 md:px-6">
            <div className="grid gap-12 lg:grid-cols-2 items-center max-w-6xl mx-auto">
              <div className="space-y-6">
                <h2 className="text-4xl font-bold text-white">Get Started Today</h2>
                <p className="text-gray-300 text-lg">
                  Our retail technology experts will help you implement Slipstream's secure self-checkout system with
                  intelligent detacher and bagger components. Most stores are serving customers within 24 hours.
                </p>
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-purple-600 rounded-xl flex items-center justify-center border border-purple-400 shadow-lg shadow-purple-500/25">
                      <Smartphone className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <h3 className="font-medium text-white">Mobile Shopify Checkout</h3>
                      <p className="text-sm text-gray-400">Customers pay directly on their phone</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-purple-600 rounded-xl flex items-center justify-center border border-purple-400 shadow-lg shadow-purple-500/25">
                      <Scan className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <h3 className="font-medium text-white">Individual Item IDs</h3>
                      <p className="text-sm text-gray-400">Every item gets unique tracking</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-purple-600 rounded-xl flex items-center justify-center border border-purple-400 shadow-lg shadow-purple-500/25">
                      <Users className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <h3 className="font-medium text-white">Complete Setup Package</h3>
                      <p className="text-sm text-gray-400">Hardware, training, and ongoing support</p>
                    </div>
                  </div>
                </div>
              </div>

              <Card className="bg-gray-900 border-gray-800 p-8">
                <CardHeader className="p-0 mb-6">
                  <CardTitle className="text-xl text-white">Schedule Your Demo</CardTitle>
                  <CardDescription className="text-gray-400">
                    See mobile QR checkout and individual item tracking in action.
                  </CardDescription>
                </CardHeader>
                <CardContent className="p-0 space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Input
                      placeholder="First Name"
                      className="bg-gray-800 border-gray-700 text-white placeholder:text-gray-500"
                    />
                    <Input
                      placeholder="Last Name"
                      className="bg-gray-800 border-gray-700 text-white placeholder:text-gray-500"
                    />
                  </div>
                  <Input
                    placeholder="Store Name"
                    className="bg-gray-800 border-gray-700 text-white placeholder:text-gray-500"
                  />
                  <Input
                    type="email"
                    placeholder="Email"
                    className="bg-gray-800 border-gray-700 text-white placeholder:text-gray-500"
                  />
                  <Input
                    placeholder="Phone"
                    className="bg-gray-800 border-gray-700 text-white placeholder:text-gray-500"
                  />
                  <Button className="w-full bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white py-3 font-medium shadow-lg shadow-purple-500/25">
                    Schedule Demo
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="flex flex-col gap-2 sm:flex-row py-8 w-full shrink-0 items-center px-4 md:px-6 border-t border-gray-800">
        <div className="flex items-center gap-3">
          <div className="w-6 h-6 rounded p-1 flex items-center justify-center text-black bg-black">
            <Image src="/slipstream-logo.png" alt="Slipstream Logo" width={16} height={16} className="w-4 h-4" />
          </div>
          <span className="text-sm font-medium text-white">Slipstream</span>
        </div>
        <p className="text-xs text-gray-400 sm:ml-4">© 2024 Slipstream.</p>
        <nav className="sm:ml-auto flex gap-6">
          <Link href="#" className="text-xs hover:underline underline-offset-4 text-gray-400 hover:text-white">
            Privacy
          </Link>
          <Link href="#" className="text-xs hover:underline underline-offset-4 text-gray-400 hover:text-white">
            Terms
          </Link>
          <Link href="#" className="text-xs hover:underline underline-offset-4 text-gray-400 hover:text-white">
            Support
          </Link>
        </nav>
      </footer>
    </div>
  )
}
