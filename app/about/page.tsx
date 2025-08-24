"use client"

import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Target, Award, Globe, ArrowRight } from "lucide-react"
import Link from "next/link"

export default function AboutPage() {
  const teamMembers = [
    {
      name: "Sarah Chen",
      role: "Operations Director",
      experience: "8+ years scaling YC startups",
      image: "/professional-woman-operations-director.png",
    },
    {
      name: "Marcus Rodriguez",
      role: "Technical Lead",
      experience: "10+ years in automation & AI",
      image: "/professional-technical-lead.png",
    },
    {
      name: "Priya Patel",
      role: "Customer Success Manager",
      experience: "6+ years in startup support",
      image: "/professional-woman-customer-success.png",
    },
  ]

  const values = [
    {
      icon: Target,
      title: "Precision & Excellence",
      description:
        "We deliver operations support with meticulous attention to detail and unwavering quality standards.",
    },
    {
      icon: Globe,
      title: "Global Perspective",
      description: "Our distributed team brings diverse expertise and 24/7 coverage to support your growing startup.",
    },
    {
      icon: Award,
      title: "Startup-First Approach",
      description: "We understand the unique challenges of scaling startups and tailor our services accordingly.",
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
              <Link href="/pricing" className="text-muted-foreground hover:text-foreground transition-colors">
                Pricing
              </Link>
              <Link href="/about" className="text-primary font-medium">
                About
              </Link>
              <Link href="/contact" className="text-muted-foreground hover:text-foreground transition-colors">
                Contact
              </Link>
              <Button asChild>
                <Link href="/#consultation">Get Started</Link>
              </Button>
            </nav>
          </div>
        </div>
      </header>

      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <Badge variant="secondary" className="mb-4">
            About Remote ProOps
          </Badge>
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Empowering Startups to Scale Efficiently</h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
            Founded by former YC startup operators, Remote ProOps understands the unique challenges of scaling a
            startup. We provide the operational backbone that allows founders to focus on product and growth.
          </p>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Our Mission</h2>
              <p className="text-lg text-muted-foreground mb-6">
                We believe that every startup deserves world-class operational support without the overhead of building
                an entire operations team. Our mission is to democratize access to premium operations services, enabling
                startups to compete with larger organizations from day one.
              </p>
              <p className="text-lg text-muted-foreground mb-8">
                By leveraging cutting-edge automation, AI tools, and proven processes, we deliver enterprise-grade
                operations support at startup-friendly pricing.
              </p>
              <Button asChild>
                <Link href="/services">
                  Explore Our Services
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
            <div className="relative">
              <div className="rounded-2xl p-8">
                <img
                  src="/modern-startup-office-with-remote-team-collaborati.png"
                  alt="Remote team collaboration"
                  className="rounded-lg w-full h-auto"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Core Values</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              The principles that guide everything we do for our startup partners.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                <CardHeader>
                  <value.icon className="h-12 w-12 text-primary mb-4 mx-auto" />
                  <CardTitle>{value.title}</CardTitle>
                  <CardDescription>{value.description}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Meet Our Leadership Team</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Experienced operators who've scaled startups from seed to IPO.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="w-32 h-32 mx-auto mb-4 rounded-full overflow-hidden border-2 border-primary/30">
                    <img
                      src={member.image || "/placeholder.svg"}
                      alt={member.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <CardTitle>{member.name}</CardTitle>
                  <CardDescription className="text-primary font-medium">{member.role}</CardDescription>
                  <p className="text-sm text-muted-foreground mt-2">{member.experience}</p>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Scale Your Operations?</h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Join the growing number of YC startups that trust Remote ProOps with their operational excellence.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" asChild>
              <Link href="/#consultation">Book Free Consultation</Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="/services">View Our Services</Link>
            </Button>
          </div>
        </div>
      </section>

      <footer className="border-t py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-lg font-semibold mb-4">Remote ProOps</h3>
              <p className="text-muted-foreground">
                Operations excellence for growing startups. Streamline your processes and focus on what matters most.
              </p>
            </div>
            <div>
              <h4 className="text-sm font-semibold mb-4">Navigation</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="/" className="hover:text-foreground transition-colors">
                    Home
                  </Link>
                </li>
                <li>
                  <Link href="/services" className="hover:text-foreground transition-colors">
                    Services
                  </Link>
                </li>
                <li>
                  <Link href="/pricing" className="hover:text-foreground transition-colors">
                    Pricing
                  </Link>
                </li>
                <li>
                  <Link href="/about" className="hover:text-foreground transition-colors">
                    About
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-foreground transition-colors">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-semibold mb-4">Packages</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>Starter Package</li>
                <li>Growth Package</li>
                <li>Enterprise Package</li>
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-semibold mb-4">Contact</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>afterhours5455@gmail.com</li>
                <li>
                  <Link href="/#consultation" className="hover:text-foreground transition-colors">
                    Book Consultation
                  </Link>
                </li>
                <li>Support Center</li>
              </ul>
            </div>
          </div>
          <div className="border-t mt-8 pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2025 Remote ProOps. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
