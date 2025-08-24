"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { MessageSquare, Send, X, User, Bot, Calendar, Mail } from "lucide-react"

interface Message {
  id: string
  text: string
  sender: "user" | "bot"
  timestamp: Date
}

export function LiveChat() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      text: "Hi! I'm here to help you with Remote ProOps. How can I assist you today?",
      sender: "bot",
      timestamp: new Date(),
    },
  ])
  const [inputValue, setInputValue] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const getBotResponse = (userMessage: string): string => {
    const message = userMessage.toLowerCase()

    if (message.includes("pricing") || message.includes("cost") || message.includes("price")) {
      return "We offer three packages: Starter ($2,500/month), Growth ($4,500/month), and Enterprise ($8,500/month). Would you like me to connect you with our team to discuss which package fits your needs?"
    }

    if (message.includes("services") || message.includes("what do you do")) {
      return "We provide complete operations support for startups including admin tasks, customer support, data entry, scheduling, IT support, and more. Would you like to book a consultation to discuss your specific needs?"
    }

    if (message.includes("consultation") || message.includes("book") || message.includes("call")) {
      return "Great! I can help you book a free consultation. You can either scroll down to fill out our consultation form, or I can connect you directly with our team. What works better for you?"
    }

    if (message.includes("contact") || message.includes("email") || message.includes("reach")) {
      return "You can reach us at afterhours5455@gmail.com or use our contact form. We typically respond within 4 hours during business hours (9 AM - 6 PM PST). Would you like me to help you get in touch?"
    }

    if (message.includes("hello") || message.includes("hi") || message.includes("hey")) {
      return "Hello! Welcome to Remote ProOps. We help YC startups streamline their operations so they can focus on growth. What would you like to know about our services?"
    }

    if (message.includes("team") || message.includes("employees") || message.includes("size")) {
      return "We work with startups of all sizes! Our Starter package is perfect for 1-10 employees, Growth for 11-15 employees, and Enterprise for 16-300 employees. What's your current team size?"
    }

    return "I'd be happy to help you with that! For detailed questions, I recommend booking a free consultation with our team or sending us a message through our contact form. Would you like me to help you get connected?"
  }

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputValue,
      sender: "user",
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInputValue("")
    setIsTyping(true)

    // Simulate bot typing delay
    setTimeout(() => {
      const botResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: getBotResponse(inputValue),
        sender: "bot",
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, botResponse])
      setIsTyping(false)
    }, 1000)
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSendMessage()
    }
  }

  const handleBookConsultation = () => {
    setIsOpen(false)
    document.getElementById("consultation")?.scrollIntoView({ behavior: "smooth" })
  }

  const handleContactForm = () => {
    setIsOpen(false)
    document.getElementById("contact-form")?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <>
      {/* Chat Toggle Button */}
      <Button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-50 rounded-full h-14 w-14 shadow-lg"
        size="icon"
      >
        <MessageSquare className="h-6 w-6" />
      </Button>

      {/* Chat Window */}
      {isOpen && (
        <Card className="fixed bottom-6 right-6 z-50 w-96 h-96 shadow-2xl">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-lg">Remote ProOps Chat</CardTitle>
            <Button variant="ghost" size="icon" onClick={() => setIsOpen(false)} className="h-6 w-6">
              <X className="h-4 w-4" />
            </Button>
          </CardHeader>
          <CardContent className="flex flex-col h-full p-0">
            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((message) => (
                <div key={message.id} className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"}`}>
                  <div
                    className={`flex items-start space-x-2 max-w-[80%] ${
                      message.sender === "user" ? "flex-row-reverse space-x-reverse" : ""
                    }`}
                  >
                    <div className="flex-shrink-0">
                      {message.sender === "user" ? (
                        <User className="h-6 w-6 text-primary" />
                      ) : (
                        <Bot className="h-6 w-6 text-muted-foreground" />
                      )}
                    </div>
                    <div
                      className={`rounded-lg p-3 text-sm ${
                        message.sender === "user" ? "bg-primary text-primary-foreground" : "bg-muted"
                      }`}
                    >
                      {message.text}
                    </div>
                  </div>
                </div>
              ))}

              {isTyping && (
                <div className="flex justify-start">
                  <div className="flex items-start space-x-2">
                    <Bot className="h-6 w-6 text-muted-foreground" />
                    <div className="bg-muted rounded-lg p-3 text-sm">
                      <div className="flex space-x-1">
                        <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"></div>
                        <div
                          className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"
                          style={{ animationDelay: "0.1s" }}
                        ></div>
                        <div
                          className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"
                          style={{ animationDelay: "0.2s" }}
                        ></div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Actions */}
            <div className="p-2 border-t">
              <div className="flex gap-2 mb-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleBookConsultation}
                  className="flex-1 text-xs bg-transparent"
                >
                  <Calendar className="h-3 w-3 mr-1" />
                  Book Call
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleContactForm}
                  className="flex-1 text-xs bg-transparent"
                >
                  <Mail className="h-3 w-3 mr-1" />
                  Contact
                </Button>
              </div>
            </div>

            {/* Input */}
            <div className="p-4 border-t">
              <div className="flex space-x-2">
                <Input
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Type your message..."
                  className="flex-1"
                />
                <Button onClick={handleSendMessage} size="icon">
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </>
  )
}
