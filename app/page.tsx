import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { ArrowRight, Star, Users, Award, Clock } from "lucide-react"

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img
            src="/dark-moody-tattoo-studio-interior-with-artistic-li.jpg"
            alt="Menna Tattoo Studio Interior"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-background/70" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
          <Badge className="mb-6 bg-primary/20 text-primary-foreground border-primary/30 text-sm font-medium">
            Premium Tattoo Studio
          </Badge>

          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold font-playfair text-foreground mb-6 leading-tight">
            <span className="text-balance">
              Art That Lives
              <span className="text-primary block">On Your Skin</span>
            </span>
          </h1>

          <p className="text-lg sm:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
            Experience the finest in custom tattoo artistry. Our skilled artists transform your vision into permanent
            masterpieces with precision, creativity, and care.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button
              size="lg"
              className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-8 py-3 text-lg group"
            >
              Book Your Session
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="border-border text-foreground hover:bg-card px-8 py-3 text-lg bg-transparent"
            >
              View Gallery
            </Button>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-primary rounded-full flex justify-center">
            <div className="w-1 h-3 bg-primary rounded-full mt-2 animate-pulse" />
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Users, number: "2000+", label: "Happy Clients" },
              { icon: Award, number: "8+", label: "Years Experience" },
              { icon: Star, number: "4.9", label: "Average Rating" },
              { icon: Clock, number: "24/7", label: "Aftercare Support" },
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <stat.icon className="h-8 w-8 text-primary mx-auto mb-4" />
                <div className="text-3xl font-bold font-playfair text-foreground mb-2">{stat.number}</div>
                <div className="text-muted-foreground font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Work Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-primary/20 text-primary-foreground border-primary/30">Our Artistry</Badge>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-playfair text-foreground mb-6">
              Featured <span className="text-primary">Masterpieces</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Discover some of our most celebrated works, each telling a unique story through ink and artistry.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Geometric Mandala",
                category: "Sacred Geometry",
                image: "/detailed-geometric-mandala-tattoo-on-arm-black-and.jpg",
              },
              {
                title: "Realistic Portrait",
                category: "Realism",
                image: "/hyperrealistic-portrait-tattoo-black-and-grey-shad.jpg",
              },
              {
                title: "Japanese Dragon",
                category: "Traditional",
                image: "/traditional-japanese-dragon-tattoo-colorful-sleeve.jpg",
              },
            ].map((work, index) => (
              <Card
                key={index}
                className="group overflow-hidden bg-card border-border/20 hover:border-primary/30 transition-all duration-300"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={work.image || "/placeholder.svg"}
                    alt={work.title}
                    className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                <CardContent className="p-6">
                  <Badge className="mb-3 bg-primary/20 text-primary-foreground border-primary/30 text-xs">
                    {work.category}
                  </Badge>
                  <h3 className="text-xl font-semibold font-playfair text-foreground mb-2">{work.title}</h3>
                  <p className="text-muted-foreground">
                    Expertly crafted with attention to detail and artistic precision.
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/gallery">
              <Button
                variant="outline"
                size="lg"
                className="border-primary text-primary hover:bg-primary hover:text-primary-foreground group bg-transparent"
              >
                View Full Gallery
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Services Preview Section */}
      <section className="py-20 bg-card">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-primary/20 text-primary-foreground border-primary/30">What We Offer</Badge>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-playfair text-foreground mb-6">
              Our <span className="text-primary">Services</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              From custom designs to cover-ups, we offer comprehensive tattoo services with the highest standards of
              artistry and safety.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Custom Tattoos",
                description: "Unique designs tailored to your vision and style preferences.",
                price: "Starting at $150",
              },
              {
                title: "Cover-ups",
                description: "Transform old tattoos into stunning new masterpieces.",
                price: "Starting at $200",
              },
              {
                title: "Touch-ups",
                description: "Refresh and restore your existing tattoos to their former glory.",
                price: "Starting at $100",
              },
            ].map((service, index) => (
              <Card
                key={index}
                className="bg-background border-border/20 hover:border-primary/30 transition-all duration-300 group"
              >
                <CardContent className="p-8 text-center">
                  <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-primary/30 transition-colors">
                    <div className="w-8 h-8 bg-primary rounded-full" />
                  </div>
                  <h3 className="text-xl font-semibold font-playfair text-foreground mb-4">{service.title}</h3>
                  <p className="text-muted-foreground mb-6 leading-relaxed">{service.description}</p>
                  <div className="text-primary font-semibold text-lg mb-4">{service.price}</div>
                  <Button
                    variant="outline"
                    className="border-primary text-primary hover:bg-primary hover:text-primary-foreground w-full bg-transparent"
                  >
                    Learn More
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/services">
              <Button
                size="lg"
                className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-8 group"
              >
                View All Services
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-primary/20 text-primary-foreground border-primary/30">Client Love</Badge>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-playfair text-foreground mb-6">
              What Our <span className="text-primary">Clients Say</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                name: "Sarah Johnson",
                rating: 5,
                text: "Absolutely incredible experience! The attention to detail and artistry exceeded all my expectations.",
              },
              {
                name: "Mike Chen",
                rating: 5,
                text: "Professional, clean, and talented. My sleeve turned out better than I ever imagined possible.",
              },
              {
                name: "Emma Rodriguez",
                rating: 5,
                text: "The aftercare support was amazing. They truly care about their clients and their art.",
              },
            ].map((testimonial, index) => (
              <Card key={index} className="bg-card border-border/20">
                <CardContent className="p-8">
                  <div className="flex mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 text-primary fill-current" />
                    ))}
                  </div>
                  <p className="text-muted-foreground mb-6 leading-relaxed italic">"{testimonial.text}"</p>
                  <div className="font-semibold text-foreground">{testimonial.name}</div>
                </CardContent>
              </Card>
            ))}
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
            Book a consultation today and let's bring your vision to life with exceptional artistry and care.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button
              size="lg"
              variant="secondary"
              className="bg-background text-foreground hover:bg-background/90 font-semibold px-8 py-3 text-lg"
            >
              Book Consultation
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary px-8 py-3 text-lg bg-transparent"
            >
              Call (555) 123-TATT
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
