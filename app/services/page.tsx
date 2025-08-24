"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, Users, Zap, Shield, HeadphonesIcon, Database, Settings } from "lucide-react"
import Link from "next/link"
import { ThemeToggle } from "@/components/theme-toggle"

export default function ServicesPage() {
  const services = [
    {
      icon: <Users className="h-6 w-6" />,
      title: "Administrative Support",
      description: "Comprehensive admin services to keep your operations running smoothly",
      features: [
        "Email management and organization",
        "Calendar scheduling and coordination",
        "Document preparation and filing",
        "Travel arrangements and booking",
        "Meeting preparation and follow-up",
      ],
    },
    {
      icon: <Database className="h-6 w-6" />,
      title: "Data Entry & Management",
      description: "Accurate data processing and management solutions",
      features: [
        "CRM data entry and maintenance",
        "Lead qualification and research",
        "Database cleanup and organization",
        "Spreadsheet creation and analysis",
        "Data migration and integration",
      ],
    },
    {
      icon: <HeadphonesIcon className="h-6 w-6" />,
      title: "Customer Support",
      description: "Professional customer service to enhance your client relationships",
      features: [
        "Live chat support coverage",
        "Email support management",
        "Ticket routing and escalation",
        "Customer onboarding assistance",
        "FAQ development and maintenance",
      ],
    },
    {
      icon: <Settings className="h-6 w-6" />,
      title: "IT Support & Management",
      description: "Technical support and system administration services",
      features: [
        "Help desk support",
        "Software setup and configuration",
        "User account management",
        "System monitoring and maintenance",
        "Technical documentation",
      ],
    },
    {
      icon: <Zap className="h-6 w-6" />,
      title: "Process Optimization",
      description: "Streamline your workflows for maximum efficiency",
      features: [
        "Workflow analysis and improvement",
        "Standard operating procedures",
        "Automation implementation",
        "Quality assurance protocols",
        "Performance metrics tracking",
      ],
    },
    {
      icon: <Shield className="h-6 w-6" />,
      title: "Compliance & Security",
      description: "Ensure your operations meet industry standards",
      features: [
        "Compliance monitoring",
        "Security protocol implementation",
        "Risk assessment and mitigation",
        "Audit preparation and support",
        "Policy development and training",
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
              <Link href="/services" className="text-primary font-medium">
                Services
              </Link>
              <Link href="/pricing" className="text-muted-foreground hover:text-foreground transition-colors">
                Pricing
              </Link>
              <Link href="/about" className="text-muted-foreground hover:text-foreground transition-colors">
                About
              </Link>
              <Link href="/contact" className="text-muted-foreground hover:text-foreground transition-colors">
                Contact
              </Link>
              <ThemeToggle />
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
            Comprehensive Operations Support
          </Badge>
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Our Services</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
            From administrative support to technical management, we provide comprehensive operational services tailored
            specifically for YC startups and growing companies.
          </p>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Card key={index} className="h-full hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 bg-primary/10 rounded-lg text-primary">{service.icon}</div>
                    <CardTitle>{service.title}</CardTitle>
                  </div>
                  <CardDescription>{service.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {service.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start gap-2">
                        <CheckCircle className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-muted-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Streamline Your Operations?</h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Let's discuss how our services can help your startup scale efficiently and focus on what matters most.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" asChild>
              <Link href="/#consultation">Book Free Consultation</Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="/pricing">View Pricing</Link>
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
