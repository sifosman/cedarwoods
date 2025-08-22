import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ArrowRight, MapPin, Search, Users, Award, Leaf } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { getPropertiesAction } from "@/app/actions/property-actions"
import type { Property } from "@/types/property"

// Placeholder data for featured properties
// const featuredProperties = [
//   {
//     id: "1",
//     title: "Elegant Family Home in Newlands",
//     location: "Newlands, Cape Town",
//     price: "R 8,500,000",
//     beds: 4,
//     baths: 3,
//     sqft: 320,
//     imageUrl: "/placeholder.svg?height=300&width=400",
//     tag: "Featured",
//   },
//   {
//     id: "2",
//     title: "Charming Cottage in Kenilworth",
//     location: "Kenilworth, Cape Town",
//     price: "R 5,250,000",
//     beds: 3,
//     baths: 2,
//     sqft: 180,
//     imageUrl: "/placeholder.svg?height=300&width=400",
//     tag: "New Listing",
//   },
//   {
//     id: "3",
//     title: "Modern Apartment in Claremont",
//     location: "Claremont, Cape Town",
//     price: "R 3,800,000",
//     beds: 2,
//     baths: 2,
//     sqft: 120,
//     imageUrl: "/placeholder.svg?height=300&width=400",
//     tag: "Great Value",
//   },
// ]

// Placeholder for core values
const coreValues = [
  {
    icon: <Award className="h-8 w-8 text-primary" />,
    title: "Integrity",
    description: "Transparent, honest guidance in every transaction.",
  },
  {
    icon: <Users className="h-8 w-8 text-primary" />,
    title: "Personalised Service",
    description: "Boutique experience tailored to your unique needs.",
  },
  {
    icon: <MapPin className="h-8 w-8 text-primary" />,
    title: "Local Knowledge",
    description: "Deep insights into Cape Town's Southern Suburbs.",
  },
  {
    icon: <Leaf className="h-8 w-8 text-primary" />,
    title: "Natural Harmony",
    description: "Inspired by nature, grounded in trust and care.",
  },
]

export default async function HomePage() {
  const allProperties: Property[] = await getPropertiesAction()
  const featuredProperties = allProperties
    .filter((p) => p.tag === "Featured" || p.status === "For Sale") // Example filter
    .sort((a, b) => new Date(b.dateAdded).getTime() - new Date(a.dateAdded).getTime()) // Sort by newest
    .slice(0, 3) // Take top 3
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[70vh] min-h-[500px] max-h-[700px] w-full">
        <Image
          src="/placeholder.svg?height=700&width=1200"
          alt="Scenic view of a Cape Town property"
          layout="fill"
          objectFit="cover"
          className="brightness-50"
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/40 text-center text-brand-white p-6">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 font-serif leading-tight">
            Cedarwoods Realty
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-2xl font-sans">
            Rooted in Trust. Grown with Care. <br /> Discover your perfect Cape Town home with us.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button
              asChild
              size="lg"
              className="bg-primary hover:bg-primary/90 text-primary-foreground font-serif px-8 py-6 text-lg"
            >
              <Link href="/properties">Find Your Home</Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-brand-white text-brand-white hover:bg-brand-white/10 font-serif px-8 py-6 text-lg"
            >
              <Link href="/contact#valuation">List Your Property</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Property Search Bar - Simplified */}
      <section className="py-12 md:py-16 bg-secondary">
        <div className="container mx-auto px-4 md:px-6">
          <Card className="shadow-lg border-brand-grey/20">
            <CardHeader>
              <CardTitle className="text-2xl font-serif text-primary">Search Properties</CardTitle>
              <CardDescription className="font-sans">Find your dream property in the Southern Suburbs.</CardDescription>
            </CardHeader>
            <CardContent>
              <form className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 items-end">
                <div>
                  <Label htmlFor="location" className="font-sans">
                    Location
                  </Label>
                  <Input id="location" placeholder="e.g., Newlands, Rondebosch" className="font-sans mt-1" />
                </div>
                <div>
                  <Label htmlFor="property-type" className="font-sans">
                    Property Type
                  </Label>
                  <Select>
                    <SelectTrigger id="property-type" className="font-sans mt-1">
                      <SelectValue placeholder="Any" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="house">House</SelectItem>
                      <SelectItem value="apartment">Apartment</SelectItem>
                      <SelectItem value="townhouse">Townhouse</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="price-range" className="font-sans">
                    Price Range
                  </Label>
                  <Select>
                    <SelectTrigger id="price-range" className="font-sans mt-1">
                      <SelectValue placeholder="Any" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="0-3m">R0 - R3,000,000</SelectItem>
                      <SelectItem value="3m-6m">R3,000,000 - R6,000,000</SelectItem>
                      <SelectItem value="6m-10m">R6,000,000 - R10,000,000</SelectItem>
                      <SelectItem value="10m+">R10,000,000+</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <Button
                  type="submit"
                  size="lg"
                  className="bg-primary hover:bg-primary/90 text-primary-foreground w-full lg:w-auto font-serif"
                >
                  <Search className="mr-2 h-5 w-5" /> Search
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Featured Properties Section */}
      <section className="py-12 md:py-20 bg-brand-white">
        <div className="container mx-auto px-4 md:px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 font-serif text-primary">
            Featured Properties
          </h2>
          <p className="text-lg text-muted-foreground text-center mb-10 max-w-2xl mx-auto font-sans">
            Handpicked selections from the finest homes in Cape Town's Southern Suburbs.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProperties && featuredProperties.length > 0 ? (
              featuredProperties.map((property) => (
                <Card
                  key={property.id}
                  className="overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 flex flex-col"
                >
                  <CardHeader className="p-0 relative">
                    <Image
                      src={property.imageUrl || "/placeholder.svg"}
                      alt={property.title}
                      width={400}
                      height={300}
                      className="object-cover w-full h-60"
                    />
                    {property.tag && (
                      <div className="absolute top-4 left-4 bg-accent text-accent-foreground px-3 py-1 text-xs font-semibold rounded font-sans">
                        {property.tag}
                      </div>
                    )}
                  </CardHeader>
                  <CardContent className="p-6 flex-grow">
                    <h3 className="text-xl font-semibold mb-1 font-serif text-primary">{property.title}</h3>
                    <p className="text-sm text-muted-foreground mb-3 font-sans flex items-center">
                      <MapPin className="h-4 w-4 mr-1 text-brand-grey" /> {property.location}
                    </p>
                    <p className="text-2xl font-bold text-primary mb-3 font-serif">{property.price}</p>
                    <div className="flex items-center space-x-4 text-sm text-muted-foreground font-sans">
                      <span>{property.beds} Beds</span>
                      <span>&bull;</span>
                      <span>{property.baths} Baths</span>
                      <span>&bull;</span>
                      <span>{property.sqft} m²</span>
                    </div>
                  </CardContent>
                  <CardFooter className="p-6 bg-secondary/50">
                    <Button
                      asChild
                      variant="outline"
                      className="w-full border-primary text-primary hover:bg-primary/10 font-serif"
                    >
                      <Link href={`/properties/${property.id}`}>View Details</Link>
                    </Button>
                  </CardFooter>
                </Card>
              ))
            ) : (
              <p className="col-span-full text-center text-muted-foreground font-sans">
                No featured properties available at the moment.
              </p>
            )}
          </div>
          <div className="text-center mt-12">
            <Button
              asChild
              size="lg"
              variant="default"
              className="bg-primary hover:bg-primary/90 text-primary-foreground font-serif"
            >
              <Link href="/properties">
                View All Properties <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Why Choose Us / Core Values Section */}
      <section className="py-12 md:py-20 bg-secondary">
        <div className="container mx-auto px-4 md:px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 font-serif text-primary">
            Why Cedarwoods Realty?
          </h2>
          <p className="text-lg text-muted-foreground text-center mb-12 max-w-3xl mx-auto font-sans">
            We offer a boutique, personalised real estate experience rooted in trust, reliability, and an appreciation
            for nature, people, and place.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {coreValues.map((value) => (
              <div
                key={value.title}
                className="text-center p-6 bg-brand-white rounded-lg shadow-md hover:shadow-lg transition-shadow"
              >
                <div className="flex justify-center mb-4">{value.icon}</div>
                <h3 className="text-xl font-semibold mb-2 font-serif text-primary">{value.title}</h3>
                <p className="text-sm text-muted-foreground font-sans">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="py-12 md:py-20 bg-brand-green text-brand-white">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 font-serif">Ready to Find Your Place?</h2>
          <p className="text-lg mb-8 max-w-xl mx-auto font-sans">
            Whether buying, selling, or renting, our team is here to provide expert guidance and personal service.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              asChild
              size="lg"
              className="bg-brand-white text-primary hover:bg-brand-white/90 font-serif px-8 py-6 text-lg"
            >
              <Link href="/contact">Contact Us Today</Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-brand-white text-brand-white hover:bg-brand-white/10 font-serif px-8 py-6 text-lg"
            >
              <Link href="/about">Learn More About Us</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
