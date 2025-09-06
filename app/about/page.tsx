import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { ArrowRight, Heart, Shield, Palette, Users } from "lucide-react"

export default function AboutPage() {
  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-b from-background to-card">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="mb-6 bg-primary/20 text-primary-foreground border-primary/30">Our Story</Badge>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-playfair text-foreground mb-6 text-balance">
              Where Art Meets <span className="text-primary">Passion</span>
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed max-w-3xl mx-auto">
              Founded in 2015, Menna Tattoo has grown from a small studio with big dreams into one of the most respected
              tattoo destinations in the city. Our journey is built on artistry, integrity, and an unwavering commitment
              to our craft.
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge className="mb-4 bg-primary/20 text-primary-foreground border-primary/30">Our Beginning</Badge>
              <h2 className="text-3xl sm:text-4xl font-bold font-playfair text-foreground mb-6">
                A Vision Born from <span className="text-primary">Creativity</span>
              </h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Menna Tattoo was born from a simple yet powerful vision: to create a space where artistic expression
                  meets technical excellence. What started as a dream shared between passionate artists has evolved into
                  a studio that honors both traditional tattooing techniques and cutting-edge artistic innovation.
                </p>
                <p>
                  Our founder, inspired by the rich history of tattoo culture and driven by a desire to push creative
                  boundaries, established Menna Tattoo as more than just a studio—it's a sanctuary for self-expression
                  and artistic collaboration.
                </p>
                <p>
                  Today, we continue to uphold the values that built our reputation: respect for our clients, dedication
                  to our craft, and an unwavering commitment to creating art that stands the test of time.
                </p>
              </div>
            </div>
            <div className="relative">
              <img
                src="/vintage-tattoo-studio-with-classic-equipment-and-a.jpg"
                alt="Menna Tattoo Studio History"
                className="w-full h-96 object-cover rounded-lg shadow-2xl"
              />
              <div className="absolute -bottom-6 -right-6 bg-primary text-primary-foreground p-6 rounded-lg shadow-xl">
                <div className="text-2xl font-bold font-playfair">8+</div>
                <div className="text-sm">Years of Excellence</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-card">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-primary/20 text-primary-foreground border-primary/30">Our Values</Badge>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-playfair text-foreground mb-6">
              What Drives <span className="text-primary">Our Craft</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Every piece we create is guided by our core principles that define who we are as artists and as a studio.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Palette,
                title: "Artistic Excellence",
                description:
                  "We push the boundaries of tattoo artistry, constantly evolving our techniques and styles.",
              },
              {
                icon: Shield,
                title: "Safety First",
                description: "Strict hygiene protocols and premium equipment ensure your safety is never compromised.",
              },
              {
                icon: Heart,
                title: "Client Care",
                description: "Your comfort, vision, and satisfaction are at the heart of everything we do.",
              },
              {
                icon: Users,
                title: "Community",
                description: "We foster a welcoming environment where art lovers and artists come together.",
              },
            ].map((value, index) => (
              <Card
                key={index}
                className="bg-background border-border/20 hover:border-primary/30 transition-all duration-300 group text-center"
              >
                <CardContent className="p-8">
                  <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-primary/30 transition-colors">
                    <value.icon className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold font-playfair text-foreground mb-4">{value.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-primary/20 text-primary-foreground border-primary/30">Meet the Artists</Badge>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-playfair text-foreground mb-6">
              Our Talented <span className="text-primary">Team</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Each artist brings their unique style, expertise, and passion to create extraordinary tattoo experiences.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                name: "Menna Rodriguez",
                role: "Founder & Lead Artist",
                specialty: "Realism & Portraits",
                experience: "12+ Years",
                image: "/professional-female-tattoo-artist-with-artistic-ba.jpg",
                bio: "Menna founded the studio with a vision to elevate tattoo artistry. Specializing in photorealistic portraits and fine line work.",
              },
              {
                name: "Jake Thompson",
                role: "Senior Artist",
                specialty: "Traditional & Neo-Traditional",
                experience: "8+ Years",
                image: "/professional-male-tattoo-artist-with-traditional-s.jpg",
                bio: "Jake brings bold colors and classic techniques to life. His traditional work honors the roots of tattoo culture.",
              },
              {
                name: "Luna Chen",
                role: "Artist",
                specialty: "Geometric & Minimalist",
                experience: "5+ Years",
                image: "/professional-female-tattoo-artist-with-geometric-a.jpg",
                bio: "Luna creates stunning geometric designs and delicate minimalist pieces with mathematical precision and artistic flair.",
              },
            ].map((artist, index) => (
              <Card
                key={index}
                className="bg-card border-border/20 overflow-hidden group hover:border-primary/30 transition-all duration-300"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={artist.image || "/placeholder.svg"}
                    alt={artist.name}
                    className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 right-4">
                    <Badge className="bg-primary/90 text-primary-foreground">{artist.experience}</Badge>
                  </div>
                </div>
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold font-playfair text-foreground mb-1">{artist.name}</h3>
                  <div className="text-primary font-medium mb-2">{artist.role}</div>
                  <div className="text-sm text-muted-foreground mb-4">Specialty: {artist.specialty}</div>
                  <p className="text-muted-foreground text-sm leading-relaxed">{artist.bio}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-20 bg-card">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <Badge className="mb-4 bg-primary/20 text-primary-foreground border-primary/30">Our Philosophy</Badge>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-playfair text-foreground mb-6">
                Art as a <span className="text-primary">Lifelong Journey</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="space-y-6 text-muted-foreground leading-relaxed">
                  <p className="text-lg">
                    "We believe that every tattoo is more than ink on skin—it's a story, a memory, a piece of art that
                    becomes part of who you are."
                  </p>
                  <p>
                    Our philosophy centers on the belief that tattooing is a sacred art form that requires not just
                    technical skill, but emotional intelligence, cultural respect, and artistic vision. We approach each
                    piece as a collaboration between artist and client, ensuring that every tattoo reflects your unique
                    story while showcasing our artistic expertise.
                  </p>
                  <p>
                    We're committed to continuous learning, staying current with industry innovations while honoring
                    traditional techniques. This balance allows us to create timeless pieces that will age beautifully
                    and remain meaningful for years to come.
                  </p>
                </div>
                <div className="mt-8">
                  <Link href="/contact">
                    <Button className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold group">
                      Start Your Journey
                      <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </Link>
                </div>
              </div>
              <div className="relative">
                <img
                  src="/artistic-tattoo-process-with-artist-working-on-det.jpg"
                  alt="Tattoo Philosophy"
                  className="w-full h-96 object-cover rounded-lg shadow-2xl"
                />
                <div className="absolute -top-6 -left-6 bg-background border border-border/20 p-6 rounded-lg shadow-xl">
                  <div className="text-2xl font-bold font-playfair text-primary">2000+</div>
                  <div className="text-sm text-muted-foreground">Stories Told</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-playfair text-primary-foreground mb-6">
            Ready to Create Your <span className="text-primary-foreground/80">Masterpiece?</span>
          </h2>
          <p className="text-lg text-primary-foreground/80 mb-8 max-w-2xl mx-auto leading-relaxed">
            Join the thousands who have trusted us with their stories. Let's create something extraordinary together.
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
                View Our Work
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
