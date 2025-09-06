"use client"

import { useState } from "react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import Link from "next/link"
import { ArrowRight, Filter, Grid, Heart, Eye, Calendar } from "lucide-react"

const galleryItems = [
  {
    id: 1,
    title: "Geometric Mandala Sleeve",
    category: "geometric",
    image: "/detailed-geometric-mandala-tattoo-on-arm-black-and.jpg",
    artist: "Menna",
    date: "2024",
    description: "Intricate geometric mandala design with precise line work",
  },
  {
    id: 2,
    title: "Hyperrealistic Portrait",
    category: "realism",
    image: "/hyperrealistic-portrait-tattoo-black-and-grey-shad.jpg",
    artist: "Alex",
    date: "2024",
    description: "Black and grey portrait with incredible detail and shading",
  },
  {
    id: 3,
    title: "Traditional Dragon Sleeve",
    category: "traditional",
    image: "/traditional-japanese-dragon-tattoo-colorful-sleeve.jpg",
    artist: "Sarah",
    date: "2024",
    description: "Vibrant Japanese dragon with traditional elements",
  },
  {
    id: 4,
    title: "Fine Line Botanical",
    category: "minimalist",
    image: "/delicate-fine-line-tattoo-with-minimalist-design-.jpg",
    artist: "Menna",
    date: "2024",
    description: "Delicate botanical design with fine line work",
  },
  {
    id: 5,
    title: "Neo-Traditional Rose",
    category: "neo-traditional",
    image: "/neo-traditional-rose-tattoo-with-vibrant-colors-a.jpg",
    artist: "Alex",
    date: "2024",
    description: "Modern take on classic rose with bold colors",
  },
  {
    id: 6,
    title: "Blackwork Ornamental",
    category: "blackwork",
    image: "/bold-blackwork-ornamental-tattoo-with-intricate-p.jpg",
    artist: "Sarah",
    date: "2024",
    description: "Bold ornamental design with intricate patterns",
  },
  {
    id: 7,
    title: "Watercolor Abstract",
    category: "watercolor",
    image: "/watercolor-abstract-tattoo-with-vibrant-splashes-.jpg",
    artist: "Menna",
    date: "2024",
    description: "Abstract watercolor design with flowing colors",
  },
  {
    id: 8,
    title: "Realistic Animal Portrait",
    category: "realism",
    image: "/realistic-animal-portrait-tattoo-with-detailed-f.jpg",
    artist: "Alex",
    date: "2024",
    description: "Detailed animal portrait with lifelike features",
  },
  {
    id: 9,
    title: "Traditional Anchor",
    category: "traditional",
    image: "/classic-american-traditional-tattoo-with-bold-lin.jpg",
    artist: "Sarah",
    date: "2024",
    description: "Classic American traditional with bold lines",
  },
  {
    id: 10,
    title: "Geometric Sacred Pattern",
    category: "geometric",
    image: "/sacred-geometry-tattoo-with-mathematical-precisi.jpg",
    artist: "Menna",
    date: "2024",
    description: "Sacred geometry with mathematical precision",
  },
  {
    id: 11,
    title: "Minimalist Symbol",
    category: "minimalist",
    image: "/minimalist-symbol-tattoo-with-clean-lines-and-si.jpg",
    artist: "Alex",
    date: "2024",
    description: "Clean, simple design with maximum impact",
  },
  {
    id: 12,
    title: "Ornamental Mandala",
    category: "blackwork",
    image: "/ornamental-mandala-tattoo-with-detailed-dotwork-.jpg",
    artist: "Sarah",
    date: "2024",
    description: "Detailed mandala with intricate dotwork",
  },
]

const categories = [
  { id: "all", name: "All Work", count: galleryItems.length },
  { id: "realism", name: "Realism", count: galleryItems.filter((item) => item.category === "realism").length },
  {
    id: "traditional",
    name: "Traditional",
    count: galleryItems.filter((item) => item.category === "traditional").length,
  },
  { id: "geometric", name: "Geometric", count: galleryItems.filter((item) => item.category === "geometric").length },
  { id: "minimalist", name: "Minimalist", count: galleryItems.filter((item) => item.category === "minimalist").length },
  {
    id: "neo-traditional",
    name: "Neo-Traditional",
    count: galleryItems.filter((item) => item.category === "neo-traditional").length,
  },
  { id: "blackwork", name: "Blackwork", count: galleryItems.filter((item) => item.category === "blackwork").length },
  { id: "watercolor", name: "Watercolor", count: galleryItems.filter((item) => item.category === "watercolor").length },
]

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState("all")
  const [selectedImage, setSelectedImage] = useState<number | null>(null)

  const filteredItems =
    activeCategory === "all" ? galleryItems : galleryItems.filter((item) => item.category === activeCategory)

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-b from-background to-card">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="mb-6 bg-primary/20 text-primary-foreground border-primary/30">Our Portfolio</Badge>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-playfair text-foreground mb-6 text-balance">
              Tattoo <span className="text-primary">Gallery</span>
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed max-w-3xl mx-auto">
              Explore our collection of exceptional tattoo artistry. Each piece represents our commitment to quality,
              creativity, and bringing our clients' visions to life.
            </p>
          </div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-12 bg-card">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <Filter className="h-5 w-5 text-primary" />
              <span className="text-lg font-semibold text-foreground">Filter by Style:</span>
            </div>
            <div className="flex flex-wrap gap-3 justify-center lg:justify-end">
              {categories.map((category) => (
                <Button
                  key={category.id}
                  variant={activeCategory === category.id ? "default" : "outline"}
                  onClick={() => setActiveCategory(category.id)}
                  className={`${
                    activeCategory === category.id
                      ? "bg-primary text-primary-foreground"
                      : "border-border/20 hover:border-primary/30"
                  } transition-all duration-200`}
                >
                  {category.name}
                  <Badge
                    className={`ml-2 ${
                      activeCategory === category.id
                        ? "bg-primary-foreground/20 text-primary-foreground"
                        : "bg-primary/20 text-primary"
                    }`}
                  >
                    {category.count}
                  </Badge>
                </Button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredItems.map((item, index) => (
              <Card
                key={item.id}
                className={`group overflow-hidden bg-card border-border/20 hover:border-primary/30 transition-all duration-500 hover:shadow-xl hover:-translate-y-2 cursor-pointer ${
                  index % 7 === 0 || index % 7 === 3 ? "sm:col-span-2 lg:col-span-1" : ""
                } ${index % 11 === 0 ? "lg:row-span-2" : ""}`}
                onClick={() => setSelectedImage(item.id)}
              >
                <div className="relative overflow-hidden">
                  <img
                    src={item.image || "/placeholder.svg"}
                    alt={item.title}
                    className={`w-full object-cover group-hover:scale-110 transition-transform duration-700 ${
                      index % 11 === 0 ? "h-96 lg:h-full" : "h-64 sm:h-80"
                    }`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="flex gap-3">
                      <div className="w-12 h-12 bg-primary/90 rounded-full flex items-center justify-center backdrop-blur-sm">
                        <Eye className="h-6 w-6 text-primary-foreground" />
                      </div>
                      <div className="w-12 h-12 bg-background/90 rounded-full flex items-center justify-center backdrop-blur-sm">
                        <Heart className="h-6 w-6 text-foreground" />
                      </div>
                    </div>
                  </div>
                  <div className="absolute top-4 left-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <Badge className="bg-primary/90 text-primary-foreground backdrop-blur-sm">
                      {item.category.charAt(0).toUpperCase() + item.category.slice(1)}
                    </Badge>
                  </div>
                </div>
                <CardContent className="p-4">
                  <h3 className="font-semibold font-playfair text-foreground mb-2 group-hover:text-primary transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-3 leading-relaxed">{item.description}</p>
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span>By {item.artist}</span>
                    <div className="flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {item.date}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredItems.length === 0 && (
            <div className="text-center py-20">
              <Grid className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-foreground mb-2">No tattoos found</h3>
              <p className="text-muted-foreground">Try selecting a different category to see more work.</p>
            </div>
          )}
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-card">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { number: "500+", label: "Tattoos Completed" },
              { number: "50+", label: "Styles Mastered" },
              { number: "3", label: "Expert Artists" },
              { number: "5", label: "Years Experience" },
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl sm:text-4xl lg:text-5xl font-bold text-primary mb-2">{stat.number}</div>
                <div className="text-muted-foreground font-medium">{stat.label}</div>
              </div>
            ))}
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
            Let's discuss your vision and create a custom tattoo that reflects your unique style and story.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link href="/contact">
              <Button
                size="lg"
                variant="secondary"
                className="bg-background text-foreground hover:bg-background/90 font-semibold px-8 py-3 text-lg group"
              >
                Start Your Journey
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <Link href="/services">
              <Button
                size="lg"
                variant="outline"
                className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary px-8 py-3 text-lg bg-transparent"
              >
                View Services
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
