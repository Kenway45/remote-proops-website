"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, Star } from "lucide-react"
import { ThemeToggle } from "@/components/theme-toggle"
import Link from "next/link"

export default function PricingPage() {
  const packages = [
    {
      name: "Starter Package",
      price: "$2,500",
      period: "/month",
      description: "Perfect for early-stage startups (1-10 employees)",
      popular: false,
      features: [
        "20 hours/week administrative support",
        "Email management and scheduling",
        "Basic data entry and CRM maintenance",
        "Customer support (email only)",
        "Standard response time (24-48 hours)",
        "Monthly performance reports",
      ],
      services: ["Administrative Support", "Data Entry & Management", "Basic Customer Support"],
    },
    {
      name: "Growth Package",
      price: "$4,500",
      period: "/month",
      description: "Ideal for scaling startups (11-15 employees)",
      popular: true,
      features: [
        "40 hours/week comprehensive support",
        "Full administrative and scheduling services",
        "Advanced data management and analytics",
        "Multi-channel customer support",
        "Basic IT support and troubleshooting",
        "Priority response time (12-24 hours)",
        "Bi-weekly strategy calls",
        "Custom workflow optimization",
      ],
      services: [
        "Administrative Support",
        "Data Entry & Management",
        "Customer Support",
        "Basic IT Support",
        "Process Optimization",
      ],
    },
    {
      name: "Enterprise Package",
      price: "$8,000",
      period: "/month",
      description: "Comprehensive solution for growing companies (16-300 employees)",
      popular: false,
      features: [
        "80+ hours/week full operational support",
        "Dedicated operations manager",
        "Complete IT support and management",
        "Advanced customer support with live chat",
        "Compliance and security management",
        "24/7 priority support",
        "Weekly strategy sessions",
        "Custom integrations and automation",
        "Quarterly business reviews",
      ],
      services: [
        "All Growth Package services",
        "Advanced IT Support",
        "Compliance & Security",
        "Dedicated Account Manager",
        "24/7 Support",
      ],
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 w-full z-50 bg-background/80 backdrop-blur-sm border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="text-2xl font-bold">
              Remote ProOps
            </Link>
            <nav className="hidden md:flex items-center space-x-8">
              <Link href="/" className="text-muted-foreground hover:text-foreground transition-colors">
                Home
              </Link>
              <Link href="/services" className="text-muted-foreground hover:text-foreground transition-colors">
                Services
              </Link>
              <Link href="/pricing" className="text-primary font-medium">
                Pricing
              </Link>
              <Link href="/about" className="text-muted-foreground hover:text-foreground transition-colors">
                About
              </Link>
              <Link href="/contact" className="text-muted-foreground hover:text-foreground transition-colors">
                Contact
              </Link>
            </nav>
            <div className="flex items-center space-x-4">
              <ThemeToggle />
              <Button asChild>
                <Link href="/#consultation">Get Started</Link>
              </Button>
            </div>
          </div>
        </div>
      </header>

      <section className="py-20 px-4">
        <div className="container mx-auto text-center">
          <Badge variant="secondary" className="mb-4">
            Transparent Pricing
          </Badge>
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Choose Your Package</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
            Flexible pricing designed to grow with your startup. All packages include dedicated support and can be
            customized to meet your specific operational needs.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {packages.map((pkg, index) => (
              <Card
                key={index}
                className={`relative hover:shadow-lg transition-shadow ${pkg.popular ? "ring-2 ring-primary shadow-lg scale-105" : ""}`}
              >
                {pkg.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <Badge className="bg-primary text-primary-foreground">
                      <Star className="h-3 w-3 mr-1" />
                      Most Popular
                    </Badge>
                  </div>
                )}

                <CardHeader className="text-center pb-4">
                  <CardTitle className="text-2xl">{pkg.name}</CardTitle>
                  <CardDescription className="text-sm">{pkg.description}</CardDescription>
                  <div className="mt-4">
                    <span className="text-4xl font-bold">{pkg.price}</span>
                    <span className="text-muted-foreground">{pkg.period}</span>
                  </div>
                </CardHeader>

                <CardContent className="space-y-6">
                  <div>
                    <h4 className="font-semibold mb-3">Included Services:</h4>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {pkg.services.map((service, serviceIndex) => (
                        <Badge key={serviceIndex} variant="secondary" className="text-xs">
                          {service}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-3">Features:</h4>
                    <ul className="space-y-2">
                      {pkg.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-start gap-2">
                          <CheckCircle className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-muted-foreground">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Button
                    className={`w-full ${pkg.popular ? "bg-primary hover:bg-primary/90" : ""}`}
                    variant={pkg.popular ? "default" : "outline"}
                    asChild
                  >
                    <Link href="/#consultation">Get Started</Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Frequently Asked Questions</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">Common questions about our pricing and services</p>
          </div>

          <div className="max-w-3xl mx-auto space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Can I customize a package?</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  All our packages can be customized to meet your specific needs. We'll work with you to create a
                  solution that fits your operational requirements and budget.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">What's included in the free consultation?</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Our free consultation includes an operational assessment, discussion of your specific needs, package
                  recommendations, and a custom proposal tailored to your startup.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">How quickly can we get started?</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  We can typically have your operations support up and running within 1-2 weeks of signing, including
                  team assignment, onboarding, and initial setup.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Scale Your Operations?</h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Book your free consultation today and discover how Remote ProOps can help your startup grow efficiently.
          </p>
          <Button size="lg" asChild>
            <Link href="/#consultation">Book Free Consultation</Link>
          </Button>
        </div>
      </section>
    </div>
  )
}
