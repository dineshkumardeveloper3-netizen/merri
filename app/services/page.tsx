import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { ArrowRight, Clock, Shield, Star, CheckCircle, Palette, Users, Heart } from "lucide-react"

export default function ServicesPage() {
  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-b from-background to-card">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="mb-6 bg-primary/20 text-primary-foreground border-primary/30">Our Services</Badge>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-playfair text-foreground mb-6 text-balance">
              Exceptional <span className="text-primary">Tattoo Services</span>
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed max-w-3xl mx-auto">
              From custom designs to cover-ups, we offer comprehensive tattoo services with the highest standards of
              artistry, safety, and client care. Discover the perfect service for your vision.
            </p>
          </div>
        </div>
      </section>

      {/* Main Services Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-primary/20 text-primary-foreground border-primary/30">What We Offer</Badge>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-playfair text-foreground mb-6">
              Professional <span className="text-primary">Tattoo Services</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Custom Tattoos",
                description: "Unique designs tailored specifically to your vision, style, and personal story.",
                price: "Starting at $150",
                duration: "2-6 hours",
                features: ["Personal consultation", "Custom design creation", "Multiple revisions", "Aftercare kit"],
                image: "/custom-tattoo-design-process-with-sketches-and-ar.jpg",
                popular: true,
              },
              {
                title: "Cover-ups",
                description: "Transform old or unwanted tattoos into stunning new masterpieces.",
                price: "Starting at $200",
                duration: "3-8 hours",
                features: ["Design assessment", "Cover-up consultation", "Color matching", "Touch-up session"],
                image: "/before-and-after-tattoo-coverup-transformation-sh.jpg",
                popular: false,
              },
              {
                title: "Touch-ups & Restoration",
                description: "Refresh and restore your existing tattoos to their former glory.",
                price: "Starting at $100",
                duration: "1-3 hours",
                features: ["Color restoration", "Line work repair", "Shading enhancement", "Free consultation"],
                image: "/tattoo-touchup-and-restoration-process-showing-b.jpg",
                popular: false,
              },
              {
                title: "Fine Line Tattoos",
                description: "Delicate, minimalist designs with precise line work and subtle details.",
                price: "Starting at $120",
                duration: "1-4 hours",
                features: ["Minimalist design", "Precision line work", "Delicate shading", "Quick healing"],
                image: "/delicate-fine-line-tattoo-with-minimalist-design-.jpg",
                popular: false,
              },
              {
                title: "Traditional Tattoos",
                description: "Classic American traditional style with bold lines and vibrant colors.",
                price: "Starting at $180",
                duration: "2-5 hours",
                features: ["Bold line work", "Vibrant colors", "Classic designs", "Timeless style"],
                image: "/classic-american-traditional-tattoo-with-bold-lin.jpg",
                popular: false,
              },
              {
                title: "Realism Portraits",
                description: "Photorealistic portraits and detailed artwork with incredible precision.",
                price: "Starting at $300",
                duration: "4-10 hours",
                features: ["Photo reference", "Detailed shading", "Realistic textures", "Multiple sessions"],
                image: "/photorealistic-portrait-tattoo-with-incredible-de.jpg",
                popular: true,
              },
            ].map((service, index) => (
              <Card
                key={index}
                className={`group overflow-hidden bg-card border-border/20 hover:border-primary/30 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 ${
                  service.popular ? "ring-2 ring-primary/20" : ""
                }`}
              >
                {service.popular && (
                  <div className="bg-primary text-primary-foreground text-center py-2 text-sm font-semibold">
                    Most Popular
                  </div>
                )}
                <div className="relative overflow-hidden">
                  <img
                    src={service.image || "/placeholder.svg"}
                    alt={service.title}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xl font-semibold font-playfair text-foreground">{service.title}</h3>
                    <Badge className="bg-primary/20 text-primary-foreground border-primary/30">
                      {service.duration}
                    </Badge>
                  </div>
                  <p className="text-muted-foreground mb-4 leading-relaxed">{service.description}</p>
                  <div className="text-2xl font-bold text-primary mb-4">{service.price}</div>
                  <div className="space-y-2 mb-6">
                    {service.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center text-sm text-muted-foreground">
                        <CheckCircle className="h-4 w-4 text-primary mr-2 flex-shrink-0" />
                        {feature}
                      </div>
                    ))}
                  </div>
                  <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold group">
                    Book This Service
                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Tattoo Styles Section */}
      <section className="py-20 bg-card">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-primary/20 text-primary-foreground border-primary/30">Tattoo Styles</Badge>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-playfair text-foreground mb-6">
              Artistic <span className="text-primary">Specialties</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Our artists specialize in various tattoo styles, each bringing their unique expertise to create your
              perfect piece.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                style: "Realism",
                description: "Photorealistic portraits and detailed artwork",
                icon: "🎨",
                examples: ["Portraits", "Animals", "Landscapes", "Objects"],
              },
              {
                style: "Traditional",
                description: "Classic American traditional with bold lines",
                icon: "⚓",
                examples: ["Anchors", "Roses", "Eagles", "Skulls"],
              },
              {
                style: "Geometric",
                description: "Mathematical precision meets artistic vision",
                icon: "📐",
                examples: ["Mandalas", "Sacred geometry", "Patterns", "Abstract"],
              },
              {
                style: "Minimalist",
                description: "Clean, simple designs with maximum impact",
                icon: "✨",
                examples: ["Fine lines", "Small symbols", "Text", "Delicate art"],
              },
              {
                style: "Neo-Traditional",
                description: "Modern twist on classic traditional style",
                icon: "🌹",
                examples: ["Stylized animals", "Flowers", "Characters", "Portraits"],
              },
              {
                style: "Blackwork",
                description: "Bold black ink designs and patterns",
                icon: "⚫",
                examples: ["Tribal", "Ornamental", "Dotwork", "Linework"],
              },
              {
                style: "Watercolor",
                description: "Vibrant colors that mimic watercolor paintings",
                icon: "🎨",
                examples: ["Abstract art", "Flowers", "Animals", "Splashes"],
              },
              {
                style: "Japanese",
                description: "Traditional Japanese art and mythology",
                icon: "🐉",
                examples: ["Dragons", "Koi fish", "Cherry blossoms", "Waves"],
              },
            ].map((style, index) => (
              <Card
                key={index}
                className="bg-background border-border/20 hover:border-primary/30 transition-all duration-300 group text-center hover:shadow-lg"
              >
                <CardContent className="p-6">
                  <div className="text-4xl mb-4">{style.icon}</div>
                  <h3 className="text-xl font-semibold font-playfair text-foreground mb-3">{style.style}</h3>
                  <p className="text-muted-foreground mb-4 text-sm leading-relaxed">{style.description}</p>
                  <div className="space-y-1">
                    {style.examples.map((example, exampleIndex) => (
                      <div key={exampleIndex} className="text-xs text-muted-foreground">
                        {example}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-primary/20 text-primary-foreground border-primary/30">Our Process</Badge>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-playfair text-foreground mb-6">
              From Concept to <span className="text-primary">Completion</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              We follow a comprehensive process to ensure your tattoo experience exceeds expectations from start to
              finish.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                step: "01",
                title: "Consultation",
                description: "Discuss your vision, style preferences, and placement options with our artists.",
                icon: Users,
              },
              {
                step: "02",
                title: "Design Creation",
                description: "Our artists create a custom design tailored specifically to your vision and style.",
                icon: Palette,
              },
              {
                step: "03",
                title: "Tattoo Session",
                description: "Professional tattooing in a clean, comfortable environment with premium equipment.",
                icon: Heart,
              },
              {
                step: "04",
                title: "Aftercare Support",
                description: "Comprehensive aftercare instructions and ongoing support for optimal healing.",
                icon: Shield,
              },
            ].map((process, index) => (
              <div key={index} className="text-center group">
                <div className="relative mb-6">
                  <div className="w-20 h-20 bg-primary/20 rounded-full flex items-center justify-center mx-auto group-hover:bg-primary/30 transition-colors">
                    <process.icon className="h-10 w-10 text-primary" />
                  </div>
                  <div className="absolute -top-2 -right-2 w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-bold">
                    {process.step}
                  </div>
                </div>
                <h3 className="text-xl font-semibold font-playfair text-foreground mb-3">{process.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{process.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Information */}
      <section className="py-20 bg-card">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <Badge className="mb-4 bg-primary/20 text-primary-foreground border-primary/30">
                Pricing Information
              </Badge>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-playfair text-foreground mb-6">
                Transparent <span className="text-primary">Pricing</span>
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Our pricing is based on the complexity, size, and time required for each piece. All consultations
                include a detailed quote.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <Card className="bg-background border-border/20">
                <CardHeader>
                  <CardTitle className="text-xl font-playfair text-foreground flex items-center">
                    <Clock className="h-6 w-6 text-primary mr-3" />
                    Hourly Rates
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Small tattoos (1-2 hours)</span>
                    <span className="font-semibold text-foreground">$150-300</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Medium tattoos (3-5 hours)</span>
                    <span className="font-semibold text-foreground">$400-750</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Large tattoos (6+ hours)</span>
                    <span className="font-semibold text-foreground">$900+</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Touch-ups (existing clients)</span>
                    <span className="font-semibold text-foreground">$100-200</span>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-background border-border/20">
                <CardHeader>
                  <CardTitle className="text-xl font-playfair text-foreground flex items-center">
                    <Star className="h-6 w-6 text-primary mr-3" />
                    What's Included
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {[
                    "Free initial consultation",
                    "Custom design creation",
                    "Premium tattoo equipment",
                    "Sterile, safe environment",
                    "Aftercare kit and instructions",
                    "Follow-up support",
                    "Touch-up within 6 months (if needed)",
                  ].map((item, index) => (
                    <div key={index} className="flex items-center text-muted-foreground">
                      <CheckCircle className="h-4 w-4 text-primary mr-3 flex-shrink-0" />
                      {item}
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>

            <div className="text-center mt-12">
              <p className="text-muted-foreground mb-6">
                All prices are estimates. Final pricing determined during consultation based on design complexity and
                size.
              </p>
              <Link href="/contact">
                <Button
                  size="lg"
                  className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-8 group"
                >
                  Get Your Quote
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="mb-4 bg-primary/20 text-primary-foreground border-primary/30">FAQ</Badge>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-playfair text-foreground mb-6">
              Frequently Asked <span className="text-primary">Questions</span>
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed max-w-3xl mx-auto">
              Here are some common questions we receive about our tattoo services. If you have any other questions, feel
              free to contact us.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-playfair text-primary-foreground mb-6">
            Ready to Start Your <span className="text-primary-foreground/80">Tattoo Journey?</span>
          </h2>
          <p className="text-lg text-primary-foreground/80 mb-8 max-w-2xl mx-auto leading-relaxed">
            Book a consultation today and let's discuss how we can bring your vision to life with exceptional artistry.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link href="/contact">
              <Button
                size="lg"
                variant="secondary"
                className="bg-background text-foreground hover:bg-background/90 font-semibold px-8 py-3 text-lg"
              >
                Book Consultation
              </Button>
            </Link>
            <Link href="/gallery">
              <Button
                size="lg"
                variant="outline"
                className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary px-8 py-3 text-lg bg-transparent"
              >
                View Portfolio
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
