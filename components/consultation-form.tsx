"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useToast } from "@/hooks/use-toast"
import { Loader2, Send } from "lucide-react"

export function ConsultationForm() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const { toast } = useToast()

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)

    const formData = new FormData(e.currentTarget)
    const data = {
      name: formData.get("name"),
      email: formData.get("email"),
      company: formData.get("company"),
      employees: formData.get("employees"),
      package: formData.get("package"),
      message: formData.get("message"),
    }

    try {
      const response = await fetch("/api/consultation", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      })

      if (response.ok) {
        toast({
          title: "Consultation Booked!",
          description: "We'll get back to you within 24 hours to schedule your free consultation.",
        })
        // Reset form
        e.currentTarget.reset()
      } else {
        throw new Error("Failed to submit form")
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "There was a problem booking your consultation. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <CardTitle>Get Started Today</CardTitle>
        <CardDescription>
          Fill out the form below and we'll reach out to schedule your free consultation within 24 hours.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name">Full Name *</Label>
              <Input id="name" name="name" required placeholder="John Doe" className="bg-input border-border" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email Address *</Label>
              <Input
                id="email"
                name="email"
                type="email"
                required
                placeholder="john@startup.com"
                className="bg-input border-border"
              />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="company">Company Name *</Label>
              <Input
                id="company"
                name="company"
                required
                placeholder="Your Startup Inc."
                className="bg-input border-border"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="employees">Team Size</Label>
              <Select name="employees">
                <SelectTrigger className="bg-input border-border">
                  <SelectValue placeholder="Select team size" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1-10">1-10 employees</SelectItem>
                  <SelectItem value="11-15">11-15 employees</SelectItem>
                  <SelectItem value="16-50">16-50 employees</SelectItem>
                  <SelectItem value="51-300">51-300 employees</SelectItem>
                  <SelectItem value="300+">300+ employees</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="package">Interested Package</Label>
            <Select name="package">
              <SelectTrigger className="bg-input border-border">
                <SelectValue placeholder="Select a package" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="starter">Starter Package</SelectItem>
                <SelectItem value="growth">Growth Package</SelectItem>
                <SelectItem value="enterprise">Enterprise Package</SelectItem>
                <SelectItem value="custom">Custom Solution</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="message">Tell us about your needs</Label>
            <Textarea
              id="message"
              name="message"
              placeholder="What operational challenges are you facing? What services are you most interested in?"
              className="bg-input border-border min-h-[100px]"
            />
          </div>

          <Button type="submit" disabled={isSubmitting} className="w-full bg-primary hover:bg-primary/90">
            {isSubmitting ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Booking Consultation...
              </>
            ) : (
              <>
                <Send className="mr-2 h-4 w-4" />
                Book Free Consultation
              </>
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
