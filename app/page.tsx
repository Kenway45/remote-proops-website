"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  CheckCircle,
  Users,
  Zap,
  Shield,
  ArrowRight,
  Mail,
  Calendar,
  Database,
  Headphones,
  Cog,
  BarChart3,
} from "lucide-react"
import { ConsultationForm } from "@/components/consultation-form"
import { AnimatedBackground } from "@/components/animated-background"
import { ScrollAnimatedSection, useScrollAnimation } from "@/components/scroll-animations"
import { ThemeToggle } from "@/components/theme-toggle"
import { useEffect, useState } from "react"
import Link from "next/link"

export default function HomePage() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  useScrollAnimation()

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }

    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [])

  return (
    <div className="min-h-screen bg-background relative">
      <AnimatedBackground />

      <nav className="fixed top-0 w-full z-50 backdrop-blur-sm bg-background/80 border-b border-border/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Link
                href="/"
                className="text-2xl font-bold text-foreground hover:text-primary transition-all duration-300"
              >
                Remote ProOps
              </Link>
            </div>
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-4">
                <Link
                  href="/"
                  className="text-primary font-medium px-3 py-2 rounded-md text-sm transition-all duration-300"
                >
                  Home
                </Link>
                <Link
                  href="/services"
                  className="text-muted-foreground hover:text-primary px-3 py-2 rounded-md text-sm font-medium transition-all duration-300"
                >
                  Services
                </Link>
                <Link
                  href="/pricing"
                  className="text-muted-foreground hover:text-primary px-3 py-2 rounded-md text-sm font-medium transition-all duration-300"
                >
                  Pricing
                </Link>
                <Link
                  href="/about"
                  className="text-muted-foreground hover:text-primary px-3 py-2 rounded-md text-sm font-medium transition-all duration-300"
                >
                  About
                </Link>
                <Link
                  href="/contact"
                  className="text-muted-foreground hover:text-primary px-3 py-2 rounded-md text-sm font-medium transition-all duration-300"
                >
                  Contact
                </Link>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <ThemeToggle />
              <Button
                className="bg-primary hover:bg-primary/90 text-primary-foreground"
                onClick={() => document.getElementById("consultation")?.scrollIntoView({ behavior: "smooth" })}
              >
                Get Started
              </Button>
            </div>
          </div>
        </div>
      </nav>

      <section className="relative py-32 px-4 sm:px-6 lg:px-8 mt-16">
        <div className="max-w-7xl mx-auto text-center">
          <ScrollAnimatedSection animation="scale">
            <Badge variant="secondary" className="mb-4 bg-muted text-muted-foreground">
              Trusted by YC Startups
            </Badge>
          </ScrollAnimatedSection>

          <ScrollAnimatedSection animation="fade">
            <h1 className="text-5xl md:text-7xl font-bold text-foreground mb-6 leading-tight">
              Complete Operations Support
            </h1>
          </ScrollAnimatedSection>

          <ScrollAnimatedSection animation="fade" className="delay-200">
            <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto leading-relaxed">
              From day-one admin tasks to enterprise-scale automation, we provide the operational backbone your startup
              needs.
            </p>
          </ScrollAnimatedSection>

          <ScrollAnimatedSection animation="scale" className="delay-400">
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="bg-primary hover:bg-primary/90 text-primary-foreground"
                onClick={() => document.getElementById("consultation")?.scrollIntoView({ behavior: "smooth" })}
              >
                Book Free Consultation
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button size="lg" variant="outline" className="border-border hover:border-primary bg-transparent" asChild>
                <Link href="/services">View Services</Link>
              </Button>
            </div>
          </ScrollAnimatedSection>
        </div>
      </section>

      <ScrollAnimatedSection animation="fade">
        <section id="services" className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Our Services</h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Comprehensive remote operations support tailored for growing startups.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  icon: Mail,
                  title: "Administrative Support",
                  desc: "Email management, file organization, and virtual assistant services using Google Workspace and Asana.",
                },
                {
                  icon: Database,
                  title: "Data Management",
                  desc: "Comprehensive data entry and management for research, customer records, and CRM systems.",
                },
                {
                  icon: Calendar,
                  title: "Scheduling & Coordination",
                  desc: "Complex scheduling for teams, investors, and global partners using Calendly and Google Calendar.",
                },
                {
                  icon: Headphones,
                  title: "Customer Support",
                  desc: "24/7 multi-channel support via email, chat, and phone using Zendesk with detailed analytics.",
                },
                {
                  icon: Cog,
                  title: "IT & Cloud Support",
                  desc: "Advanced cloud management, software integration, and 24/7 helpdesk support for your tech stack.",
                },
                {
                  icon: Zap,
                  title: "AI Automation",
                  desc: "No-code AI solutions for workflow automation, predictive analytics, and intelligent task management.",
                },
              ].map((service, index) => (
                <ScrollAnimatedSection key={index} animation="scale" className={`delay-${index * 100}`}>
                  <Card className="bg-card border-border hover:border-primary/50 transition-all duration-300 h-full">
                    <CardHeader>
                      <service.icon className="h-8 w-8 text-primary mb-2" />
                      <CardTitle className="text-foreground">{service.title}</CardTitle>
                      <CardDescription>{service.desc}</CardDescription>
                    </CardHeader>
                  </Card>
                </ScrollAnimatedSection>
              ))}
            </div>
          </div>
        </section>
      </ScrollAnimatedSection>

      <ScrollAnimatedSection animation="fade">
        <section id="pricing" className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Packages Built for Every Stage</h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Choose the perfect operations package for your startup's current needs and growth trajectory.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {/* Starter Package */}
              <ScrollAnimatedSection animation="scale" className="delay-100">
                <Card className="bg-card border-border hover:border-primary/50 transition-all duration-300 h-full">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <Users className="h-8 w-8 text-primary" />
                      <Badge variant="outline" className="border-primary/50">
                        1-10 Employees
                      </Badge>
                    </div>
                    <CardTitle className="text-2xl text-foreground">Starter Package</CardTitle>
                    <CardDescription>
                      Essential support for early-stage startups to streamline operations and focus on product
                      development.
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex items-center space-x-2">
                        <CheckCircle className="h-4 w-4 text-primary" />
                        <span className="text-sm">Administrative Support</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <CheckCircle className="h-4 w-4 text-primary" />
                        <span className="text-sm">Data Entry & Management</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <CheckCircle className="h-4 w-4 text-primary" />
                        <span className="text-sm">Basic Scheduling</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <CheckCircle className="h-4 w-4 text-primary" />
                        <span className="text-sm">Customer Support</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <CheckCircle className="h-4 w-4 text-primary" />
                        <span className="text-sm">Basic IT Support</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <CheckCircle className="h-4 w-4 text-primary" />
                        <span className="text-sm">AI Workflow Automation</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <CheckCircle className="h-4 w-4 text-primary" />
                        <span className="text-sm">Weekly Reports</span>
                      </div>
                    </div>
                    <Button
                      className="w-full mt-6 bg-transparent border-primary hover:bg-primary hover:text-primary-foreground"
                      variant="outline"
                      asChild
                    >
                      <Link href="/pricing">Learn More</Link>
                    </Button>
                  </CardContent>
                </Card>
              </ScrollAnimatedSection>

              {/* Growth Package */}
              <ScrollAnimatedSection animation="scale" className="delay-200">
                <Card className="bg-card border-primary hover:border-primary transition-all duration-300 h-full relative">
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <Badge className="bg-primary text-primary-foreground">Most Popular</Badge>
                  </div>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <BarChart3 className="h-8 w-8 text-primary" />
                      <Badge variant="outline" className="border-primary">
                        11-15 Employees
                      </Badge>
                    </div>
                    <CardTitle className="text-2xl text-primary">Growth Package</CardTitle>
                    <CardDescription>
                      Comprehensive operations for scaling startups looking to enhance efficiency across all functions.
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex items-center space-x-2">
                        <CheckCircle className="h-4 w-4 text-primary" />
                        <span className="text-sm">Everything in Starter +</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <CheckCircle className="h-4 w-4 text-primary" />
                        <span className="text-sm">Advanced Data Management</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <CheckCircle className="h-4 w-4 text-primary" />
                        <span className="text-sm">Complex Scheduling</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <CheckCircle className="h-4 w-4 text-primary" />
                        <span className="text-sm">24/7 Customer Support</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <CheckCircle className="h-4 w-4 text-primary" />
                        <span className="text-sm">Marketing Content Creation</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <CheckCircle className="h-4 w-4 text-primary" />
                        <span className="text-sm">Cloud Account Management</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <CheckCircle className="h-4 w-4 text-primary" />
                        <span className="text-sm">Advanced AI Automation</span>
                      </div>
                    </div>
                    <Button
                      className="w-full mt-6 bg-primary hover:bg-primary/90 text-primary-foreground"
                      onClick={() => document.getElementById("consultation")?.scrollIntoView({ behavior: "smooth" })}
                    >
                      Get Started
                    </Button>
                  </CardContent>
                </Card>
              </ScrollAnimatedSection>

              {/* Enterprise Package */}
              <ScrollAnimatedSection animation="scale" className="delay-300">
                <Card className="bg-card border-border hover:border-primary/50 transition-all duration-300 h-full">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <Shield className="h-8 w-8 text-primary" />
                      <Badge variant="outline" className="border-primary/50">
                        16-300 Employees
                      </Badge>
                    </div>
                    <CardTitle className="text-2xl text-foreground">Enterprise Package</CardTitle>
                    <CardDescription>
                      Full suite of remote operations for established startups requiring complex process optimization.
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex items-center space-x-2">
                        <CheckCircle className="h-4 w-4 text-primary" />
                        <span className="text-sm">Everything in Growth +</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <CheckCircle className="h-4 w-4 text-primary" />
                        <span className="text-sm">Financial Operations</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <CheckCircle className="h-4 w-4 text-primary" />
                        <span className="text-sm">Marketing Operations</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <CheckCircle className="h-4 w-4 text-primary" />
                        <span className="text-sm">Compliance Support</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <CheckCircle className="h-4 w-4 text-primary" />
                        <span className="text-sm">Advanced Cloud Management</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <CheckCircle className="h-4 w-4 text-primary" />
                        <span className="text-sm">Predictive Analytics</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <CheckCircle className="h-4 w-4 text-primary" />
                        <span className="text-sm">Comprehensive Reporting</span>
                      </div>
                    </div>
                    <Button
                      className="w-full mt-6 bg-transparent border-primary hover:bg-primary hover:text-primary-foreground"
                      variant="outline"
                      onClick={() => document.getElementById("consultation")?.scrollIntoView({ behavior: "smooth" })}
                    >
                      Contact Sales
                    </Button>
                  </CardContent>
                </Card>
              </ScrollAnimatedSection>
            </div>
          </div>
        </section>
      </ScrollAnimatedSection>

      <ScrollAnimatedSection animation="fade">
        <section id="consultation" className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Book Your Free Consultation</h2>
              <p className="text-xl text-muted-foreground">
                Let's discuss how Remote ProOps can streamline your startup's operations and accelerate your growth.
              </p>
            </div>
            <div className="bg-card/50 backdrop-blur-sm rounded-2xl p-8 border border-border">
              <ConsultationForm />
            </div>
          </div>
        </section>
      </ScrollAnimatedSection>

      <footer className="border-t border-border/20 py-12 px-4 sm:px-6 lg:px-8 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-4">Remote ProOps</h3>
              <p className="text-muted-foreground">
                Operations excellence for growing startups. Streamline your processes and focus on what matters most.
              </p>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-foreground mb-4">Navigation</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="/" className="hover:text-primary transition-colors duration-300">
                    Home
                  </Link>
                </li>
                <li>
                  <Link href="/services" className="hover:text-primary transition-colors duration-300">
                    Services
                  </Link>
                </li>
                <li>
                  <Link href="/pricing" className="hover:text-primary transition-colors duration-300">
                    Pricing
                  </Link>
                </li>
                <li>
                  <Link href="/about" className="hover:text-primary transition-colors duration-300">
                    About
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-primary transition-colors duration-300">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-foreground mb-4">Packages</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="hover:text-primary transition-colors duration-300 cursor-pointer">Starter Package</li>
                <li className="hover:text-primary transition-colors duration-300 cursor-pointer">Growth Package</li>
                <li className="hover:text-primary transition-colors duration-300 cursor-pointer">Enterprise Package</li>
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-foreground mb-4">Contact</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="hover:text-primary transition-colors duration-300 cursor-pointer">
                  afterhours5455@gmail.com
                </li>
                <li>
                  <Link href="#consultation" className="hover:text-primary transition-colors duration-300">
                    Book Consultation
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-primary transition-colors duration-300">
                    Support Center
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border/20 mt-8 pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2025 Remote ProOps. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
