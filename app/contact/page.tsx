"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Mail, Phone, MapPin, Clock, MessageSquare, Calendar } from "lucide-react"
import Link from "next/link"
import { ConsultationForm } from "@/components/consultation-form"
import { ContactForm } from "@/components/contact-form"
import { LiveChat } from "@/components/live-chat"

export default function ContactPage() {
  const contactMethods = [
    {
      icon: Mail,
      title: "Email Us",
      description: "Get in touch via email for detailed inquiries",
      contact: "afterhours5455@gmail.com",
      action: "Send Email",
    },
    {
      icon: MessageSquare,
      title: "Live Chat",
      description: "Chat with our team during business hours",
      contact: "Available 9 AM - 6 PM PST",
      action: "Start Chat",
    },
    {
      icon: Calendar,
      title: "Book a Call",
      description: "Schedule a free consultation call",
      contact: "30-minute strategy session",
      action: "Schedule Now",
    },
  ]

  const officeInfo = [
    {
      icon: MapPin,
      title: "Headquarters",
      info: "San Francisco, CA\nServing startups globally",
    },
    {
      icon: Clock,
      title: "Business Hours",
      info: "Monday - Friday\n9:00 AM - 6:00 PM PST",
    },
    {
      icon: Phone,
      title: "Response Time",
      info: "Email: Within 4 hours\nChat: Immediate",
    },
  ]

  const handleChatClick = () => {
    // The LiveChat component will handle opening the chat
  }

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
              <Link href="/about" className="text-muted-foreground hover:text-foreground transition-colors">
                About
              </Link>
              <Link href="/contact" className="text-primary font-medium">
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
            Get In Touch
          </Badge>
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Let's Discuss Your Operations Needs</h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
            Ready to streamline your startup operations? Our team is here to help you scale efficiently. Reach out for a
            free consultation and discover how Remote ProOps can transform your business.
          </p>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Choose Your Preferred Contact Method</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              We're here to help in whatever way works best for you.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {contactMethods.map((method, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                <CardHeader>
                  <method.icon className="h-12 w-12 text-primary mb-4 mx-auto" />
                  <CardTitle>{method.title}</CardTitle>
                  <CardDescription className="mb-4">{method.description}</CardDescription>
                  <p className="text-sm text-muted-foreground mb-4">{method.contact}</p>
                  <Button
                    variant="outline"
                    onClick={() => {
                      if (method.title === "Email Us") {
                        window.location.href = "mailto:afterhours5455@gmail.com"
                      } else if (method.title === "Book a Call") {
                        document.getElementById("consultation")?.scrollIntoView({ behavior: "smooth" })
                      } else if (method.title === "Live Chat") {
                        handleChatClick()
                      }
                    }}
                  >
                    {method.action}
                  </Button>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            {officeInfo.map((info, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                <CardHeader>
                  <info.icon className="h-8 w-8 text-primary mb-2 mx-auto" />
                  <CardTitle>{info.title}</CardTitle>
                  <CardDescription className="whitespace-pre-line">{info.info}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section id="contact-form" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Send Us a Message</h2>
            <p className="text-xl text-muted-foreground">
              Have a question or want to learn more? Send us a message and we'll get back to you within 4 hours.
            </p>
          </div>
          <div className="rounded-2xl p-8 border">
            <ContactForm />
          </div>
        </div>
      </section>

      <section id="consultation" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Book Your Free Consultation</h2>
            <p className="text-xl text-muted-foreground">
              Let's discuss how Remote ProOps can streamline your startup's operations and accelerate your growth.
            </p>
          </div>
          <div className="rounded-2xl p-8 border">
            <ConsultationForm />
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Frequently Asked Questions</h2>
            <p className="text-muted-foreground">Common questions about getting started with Remote ProOps</p>
          </div>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">How quickly can we get started?</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  We can typically have your operations support up and running within 1-2 weeks of our initial
                  consultation, including team assignment, onboarding, and system setup.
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
                  recommendations, and a custom proposal tailored to your startup's requirements.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Do you work with international startups?</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Yes! We work with startups globally and have team members across multiple time zones to provide
                  comprehensive coverage for your operations needs.
                </p>
              </CardContent>
            </Card>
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
                  <Link href="#consultation" className="hover:text-foreground transition-colors">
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

      <LiveChat />
    </div>
  )
}
