"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MapPin, Phone, Mail, Clock, Instagram, Facebook, MessageCircle, Send, CheckCircle } from "lucide-react"

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    size: "",
    placement: "",
    description: "",
    budget: "",
    timeline: "",
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle")

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false)
      setSubmitStatus("success")
      setFormData({
        name: "",
        email: "",
        phone: "",
        service: "",
        size: "",
        placement: "",
        description: "",
        budget: "",
        timeline: "",
      })
    }, 2000)
  }

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-b from-background to-card">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="mb-6 bg-primary/20 text-primary-foreground border-primary/30">Get In Touch</Badge>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-playfair text-foreground mb-6 text-balance">
              Contact <span className="text-primary">Menna Tattoo</span>
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed max-w-3xl mx-auto">
              Ready to start your tattoo journey? Get in touch with us to discuss your vision, book a consultation, or
              ask any questions about our services.
            </p>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact Form */}
          <div className="lg:col-span-2">
            <Card className="bg-card border-border/20">
              <CardHeader>
                <CardTitle className="text-2xl font-playfair text-foreground flex items-center">
                  <MessageCircle className="h-6 w-6 text-primary mr-3" />
                  Book Your Consultation
                </CardTitle>
                <p className="text-muted-foreground">
                  Fill out the form below and we'll get back to you within 24 hours to discuss your tattoo project.
                </p>
              </CardHeader>
              <CardContent>
                {submitStatus === "success" ? (
                  <div className="text-center py-12">
                    <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
                    <h3 className="text-xl font-semibold text-foreground mb-2">Message Sent Successfully!</h3>
                    <p className="text-muted-foreground mb-6">
                      Thank you for your inquiry. We'll get back to you within 24 hours to discuss your tattoo project.
                    </p>
                    <Button
                      onClick={() => setSubmitStatus("idle")}
                      className="bg-primary hover:bg-primary/90 text-primary-foreground"
                    >
                      Send Another Message
                    </Button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          required
                          className="w-full px-4 py-3 bg-background border border-border/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors text-foreground"
                          placeholder="Your full name"
                        />
                      </div>
                      <div>
                        <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          required
                          className="w-full px-4 py-3 bg-background border border-border/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors text-foreground"
                          placeholder="your.email@example.com"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label htmlFor="phone" className="block text-sm font-medium text-foreground mb-2">
                          Phone Number
                        </label>
                        <input
                          type="tel"
                          id="phone"
                          name="phone"
                          value={formData.phone}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 bg-background border border-border/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors text-foreground"
                          placeholder="(555) 123-4567"
                        />
                      </div>
                      <div>
                        <label htmlFor="service" className="block text-sm font-medium text-foreground mb-2">
                          Service Type *
                        </label>
                        <select
                          id="service"
                          name="service"
                          value={formData.service}
                          onChange={handleInputChange}
                          required
                          className="w-full px-4 py-3 bg-background border border-border/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors text-foreground"
                        >
                          <option value="">Select a service</option>
                          <option value="custom">Custom Tattoo</option>
                          <option value="coverup">Cover-up</option>
                          <option value="touchup">Touch-up & Restoration</option>
                          <option value="fineline">Fine Line Tattoo</option>
                          <option value="traditional">Traditional Tattoo</option>
                          <option value="realism">Realism Portrait</option>
                          <option value="consultation">Consultation Only</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label htmlFor="size" className="block text-sm font-medium text-foreground mb-2">
                          Approximate Size
                        </label>
                        <select
                          id="size"
                          name="size"
                          value={formData.size}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 bg-background border border-border/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors text-foreground"
                        >
                          <option value="">Select size</option>
                          <option value="small">Small (2-4 inches)</option>
                          <option value="medium">Medium (4-8 inches)</option>
                          <option value="large">Large (8+ inches)</option>
                          <option value="sleeve">Sleeve/Large piece</option>
                        </select>
                      </div>
                      <div>
                        <label htmlFor="placement" className="block text-sm font-medium text-foreground mb-2">
                          Placement on Body
                        </label>
                        <input
                          type="text"
                          id="placement"
                          name="placement"
                          value={formData.placement}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 bg-background border border-border/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors text-foreground"
                          placeholder="e.g., forearm, shoulder, back"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="description" className="block text-sm font-medium text-foreground mb-2">
                        Describe Your Tattoo Idea *
                      </label>
                      <textarea
                        id="description"
                        name="description"
                        value={formData.description}
                        onChange={handleInputChange}
                        required
                        rows={4}
                        className="w-full px-4 py-3 bg-background border border-border/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors text-foreground resize-none"
                        placeholder="Please describe your tattoo idea in detail, including style preferences, colors, and any reference images you have..."
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label htmlFor="budget" className="block text-sm font-medium text-foreground mb-2">
                          Budget Range
                        </label>
                        <select
                          id="budget"
                          name="budget"
                          value={formData.budget}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 bg-background border border-border/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors text-foreground"
                        >
                          <option value="">Select budget range</option>
                          <option value="under-300">Under $300</option>
                          <option value="300-600">$300 - $600</option>
                          <option value="600-1000">$600 - $1,000</option>
                          <option value="1000-2000">$1,000 - $2,000</option>
                          <option value="over-2000">Over $2,000</option>
                        </select>
                      </div>
                      <div>
                        <label htmlFor="timeline" className="block text-sm font-medium text-foreground mb-2">
                          Preferred Timeline
                        </label>
                        <select
                          id="timeline"
                          name="timeline"
                          value={formData.timeline}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 bg-background border border-border/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors text-foreground"
                        >
                          <option value="">Select timeline</option>
                          <option value="asap">As soon as possible</option>
                          <option value="1-2-weeks">1-2 weeks</option>
                          <option value="1-month">Within a month</option>
                          <option value="2-3-months">2-3 months</option>
                          <option value="flexible">Flexible</option>
                        </select>
                      </div>
                    </div>

                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-3 text-lg group"
                    >
                      {isSubmitting ? (
                        "Sending Message..."
                      ) : (
                        <>
                          Send Message
                          <Send className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                        </>
                      )}
                    </Button>
                  </form>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Contact Information */}
          <div className="space-y-8">
            {/* Studio Info */}
            <Card className="bg-card border-border/20">
              <CardHeader>
                <CardTitle className="text-xl font-playfair text-foreground flex items-center">
                  <MapPin className="h-5 w-5 text-primary mr-3" />
                  Studio Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <MapPin className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-medium text-foreground">Address</p>
                      <p className="text-muted-foreground text-sm">
                        123 Ink Street
                        <br />
                        Art District, NY 10001
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-medium text-foreground">Phone</p>
                      <p className="text-muted-foreground text-sm">(555) 123-TATTOO</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Mail className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-medium text-foreground">Email</p>
                      <p className="text-muted-foreground text-sm">hello@mennatattoo.com</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Hours */}
            <Card className="bg-card border-border/20">
              <CardHeader>
                <CardTitle className="text-xl font-playfair text-foreground flex items-center">
                  <Clock className="h-5 w-5 text-primary mr-3" />
                  Studio Hours
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    { day: "Monday", hours: "Closed" },
                    { day: "Tuesday", hours: "12:00 PM - 8:00 PM" },
                    { day: "Wednesday", hours: "12:00 PM - 8:00 PM" },
                    { day: "Thursday", hours: "12:00 PM - 8:00 PM" },
                    { day: "Friday", hours: "12:00 PM - 9:00 PM" },
                    { day: "Saturday", hours: "11:00 AM - 9:00 PM" },
                    { day: "Sunday", hours: "12:00 PM - 6:00 PM" },
                  ].map((schedule, index) => (
                    <div key={index} className="flex justify-between items-center">
                      <span className="text-foreground font-medium">{schedule.day}</span>
                      <span
                        className={`text-sm ${schedule.hours === "Closed" ? "text-muted-foreground" : "text-primary"}`}
                      >
                        {schedule.hours}
                      </span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Social Media */}
            <Card className="bg-card border-border/20">
              <CardHeader>
                <CardTitle className="text-xl font-playfair text-foreground">Follow Us</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex gap-4">
                  <Button
                    variant="outline"
                    size="icon"
                    className="border-border/20 hover:border-primary/30 hover:bg-primary/10 bg-transparent"
                  >
                    <Instagram className="h-5 w-5" />
                  </Button>
                  <Button
                    variant="outline"
                    size="icon"
                    className="border-border/20 hover:border-primary/30 hover:bg-primary/10 bg-transparent"
                  >
                    <Facebook className="h-5 w-5" />
                  </Button>
                </div>
                <p className="text-sm text-muted-foreground mt-4">
                  Follow us on social media to see our latest work and studio updates.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <section className="py-20 bg-card">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-primary/20 text-primary-foreground border-primary/30">FAQ</Badge>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-playfair text-foreground mb-6">
              Frequently Asked <span className="text-primary">Questions</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Find answers to common questions about our tattoo services, booking process, and aftercare.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {[
              {
                question: "How do I book a consultation?",
                answer:
                  "You can book a consultation by filling out our contact form above, calling us directly, or visiting our studio during business hours. We'll discuss your ideas and provide a detailed quote.",
              },
              {
                question: "What should I bring to my consultation?",
                answer:
                  "Bring any reference images, ideas about size and placement, and questions you have. We'll work together to create the perfect design for you.",
              },
              {
                question: "How much do tattoos cost?",
                answer:
                  "Pricing varies based on size, complexity, and time required. Small tattoos start at $150, while larger pieces are quoted individually. We provide detailed estimates during consultations.",
              },
              {
                question: "How long does the healing process take?",
                answer:
                  "Initial healing takes 2-3 weeks, with complete healing in 4-6 weeks. We provide comprehensive aftercare instructions and support throughout the process.",
              },
              {
                question: "Do you require a deposit?",
                answer:
                  "Yes, we require a 50% deposit to secure your appointment. This deposit goes toward your final tattoo cost and is non-refundable if you cancel within 48 hours.",
              },
              {
                question: "Can I bring my own design?",
                answer:
                  "We love working with client designs. Our artists can also modify or enhance your design to work best as a tattoo while maintaining your vision.",
              },
            ].map((faq, index) => (
              <Card key={index} className="bg-background border-border/20">
                <CardContent className="p-6">
                  <h3 className="font-semibold font-playfair text-foreground mb-3 text-lg">{faq.question}</h3>
                  <p className="text-muted-foreground leading-relaxed">{faq.answer}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <Badge className="mb-4 bg-primary/20 text-primary-foreground border-primary/30">Visit Us</Badge>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-playfair text-foreground mb-6">
              Find Our <span className="text-primary">Studio</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Located in the heart of the Art District, our studio is easily accessible and designed for your comfort.
            </p>
          </div>

          <div className="bg-card rounded-lg overflow-hidden border border-border/20">
            <div className="aspect-video bg-muted flex items-center justify-center">
              <div className="text-center">
                <MapPin className="h-16 w-16 text-primary mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-foreground mb-2">Interactive Map</h3>
                <p className="text-muted-foreground">
                  123 Ink Street, Art District, NY 10001
                  <br />
                  Click to open in Google Maps
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
