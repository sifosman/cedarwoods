import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel"
import { MapPin, BedDouble, Bath, Maximize, Mail, Phone, CalendarDays } from "lucide-react"
import Image from "next/image"
import { getPropertyByIdAction } from "@/app/actions/property-actions"
import type { Property } from "@/types/property"

// Dummy data for a single property - in a real app, this would be fetched based on [id]
// const propertyDetails = {
//   id: "1",
//   title: "Elegant Family Home in Newlands",
//   location: "Newlands, Cape Town",
//   price: "R 8,500,000",
//   beds: 4,
//   baths: 3,
//   sqft: 320,
//   description:
//     "Nestled in the heart of leafy Newlands, this elegant family home offers a perfect blend of classic charm and modern convenience. Spacious living areas, a gourmet kitchen, and a beautifully landscaped garden with a pool make this property an entertainer's dream. Enjoy stunning mountain views and proximity to top schools, parks, and amenities. A truly exceptional offering in one of Cape Town's most sought-after suburbs.",
//   features: [
//     "Mountain Views",
//     "Swimming Pool",
//     "Gourmet Kitchen",
//     "Landscaped Garden",
//     "Secure Parking",
//     "Staff Quarters",
//     "Excellent Security",
//   ],
//   images: [
//     "/placeholder.svg?height=600&width=900",
//     "/placeholder.svg?height=600&width=900",
//     "/placeholder.svg?height=600&width=900",
//     "/placeholder.svg?height=600&width=900",
//     "/placeholder.svg?height=600&width=900",
//   ],
//   agent: {
//     name: "Karen Hermans",
//     phone: "+27 82 123 4567",
//     email: "karen@cedarwoodsrealty.co.za",
//     imageUrl: "/placeholder.svg?height=100&width=100",
//   },
// }

export default async function PropertyDetailPage({ params }: { params: { id: string } }) {
  // In a real app, fetch property by params.id
  // const property = propertyDetails
  const property: Property | undefined = await getPropertyByIdAction(params.id)

  if (!property) {
    return <div className="container mx-auto py-12 text-center">Property not found.</div>
  }

  return (
    <div className="bg-secondary">
      <section className="py-8 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 md:px-6">
          <h1 className="text-3xl md:text-4xl font-bold font-serif">{property.title}</h1>
          <p className="text-lg mt-1 font-sans flex items-center">
            <MapPin className="h-5 w-5 mr-2" /> {property.location}
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 md:px-6 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content - Image Carousel & Details */}
          <div className="lg:col-span-2">
            <Card className="shadow-xl bg-brand-white">
              <CardContent className="p-0">
                <Carousel className="w-full rounded-t-lg overflow-hidden">
                  <CarouselContent>
                    {property.images && property.images.length > 0 ? (
                      property.images.map((src, index) => (
                        <CarouselItem key={index}>
                          <div className="aspect-video relative">
                            <Image
                              src={src || "/placeholder.svg?height=600&width=900&query=Property+Image"}
                              alt={`${property.title} - Image ${index + 1}`}
                              layout="fill"
                              objectFit="cover"
                            />
                          </div>
                        </CarouselItem>
                      ))
                    ) : (
                      <CarouselItem>
                        <div className="aspect-video relative">
                          <Image
                            src={"/placeholder.svg?height=600&width=900&query=Default+Property+Image"}
                            alt={`${property.title} - Default Image`}
                            layout="fill"
                            objectFit="cover"
                          />
                        </div>
                      </CarouselItem>
                    )}
                  </CarouselContent>
                  <CarouselPrevious className="ml-16" />
                  <CarouselNext className="mr-16" />
                </Carousel>
              </CardContent>
              <div className="p-6 md:p-8">
                <div className="flex flex-wrap gap-4 items-center mb-6 pb-6 border-b border-brand-grey/20">
                  <div className="text-3xl md:text-4xl font-bold text-primary font-serif">{property.price}</div>
                  <div className="flex items-center gap-4 text-muted-foreground font-sans">
                    <span className="flex items-center">
                      <BedDouble className="h-5 w-5 mr-1 text-primary" /> {property.beds} Beds
                    </span>
                    <span className="flex items-center">
                      <Bath className="h-5 w-5 mr-1 text-primary" /> {property.baths} Baths
                    </span>
                    <span className="flex items-center">
                      <Maximize className="h-5 w-5 mr-1 text-primary" /> {property.sqft} m²
                    </span>
                  </div>
                </div>

                <h2 className="text-2xl font-semibold mb-3 font-serif text-primary">Property Description</h2>
                <p className="text-muted-foreground leading-relaxed mb-6 font-sans">{property.description}</p>

                <h2 className="text-2xl font-semibold mb-4 font-serif text-primary">Key Features</h2>
                <div className="flex flex-wrap gap-2 mb-6">
                  {property.features.map((feature) => (
                    <Badge
                      key={feature}
                      variant="outline"
                      className="font-sans border-primary text-primary bg-primary/10"
                    >
                      {feature}
                    </Badge>
                  ))}
                </div>

                {/* Placeholder for Map */}
                <h2 className="text-2xl font-semibold mb-3 font-serif text-primary">Location</h2>
                <div className="aspect-video bg-muted rounded-lg mb-6 flex items-center justify-center">
                  <p className="text-muted-foreground font-sans">Embedded Map Placeholder</p>
                </div>
              </div>
            </Card>
          </div>

          {/* Sidebar - Agent Info & Contact Form */}
          <div className="lg:col-span-1 space-y-8">
            <Card className="shadow-xl bg-brand-white">
              <CardHeader className="bg-secondary">
                <CardTitle className="font-serif text-primary">Meet Your Agent</CardTitle>
              </CardHeader>
              <CardContent className="p-6 text-center">
                <Image
                  src={property.agent.imageUrl || "/placeholder.svg"}
                  alt={property.agent.name}
                  width={100}
                  height={100}
                  className="rounded-full mx-auto mb-4 border-2 border-primary"
                />
                <h3 className="text-xl font-semibold font-serif text-primary">{property.agent.name}</h3>
                <p className="text-sm text-muted-foreground font-sans">Lead Property Consultant</p>
                <div className="mt-4 space-y-2">
                  <Button
                    asChild
                    variant="outline"
                    className="w-full font-sans border-primary text-primary hover:bg-primary/10"
                  >
                    <a href={`tel:${property.agent.phone}`}>
                      <Phone className="h-4 w-4 mr-2" /> {property.agent.phone}
                    </a>
                  </Button>
                  <Button
                    asChild
                    variant="outline"
                    className="w-full font-sans border-primary text-primary hover:bg-primary/10"
                  >
                    <a href={`mailto:${property.agent.email}`}>
                      <Mail className="h-4 w-4 mr-2" /> Email Agent
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-xl bg-brand-white">
              <CardHeader className="bg-secondary">
                <CardTitle className="font-serif text-primary">Schedule a Viewing</CardTitle>
                <CardDescription className="font-sans">Interested in this property? Let us know.</CardDescription>
              </CardHeader>
              <CardContent className="p-6">
                <form className="space-y-4">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-muted-foreground font-sans">
                      Full Name
                    </label>
                    <Input id="name" type="text" className="mt-1 font-sans" placeholder="Your Name" />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-muted-foreground font-sans">
                      Email
                    </label>
                    <Input id="email" type="email" className="mt-1 font-sans" placeholder="you@example.com" />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-muted-foreground font-sans">
                      Phone (Optional)
                    </label>
                    <Input id="phone" type="tel" className="mt-1 font-sans" placeholder="Your Phone Number" />
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-muted-foreground font-sans">
                      Message
                    </label>
                    <textarea
                      id="message"
                      rows={3}
                      className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary sm:text-sm p-2 font-sans"
                      placeholder="I'd like to know more or schedule a viewing..."
                    ></textarea>
                  </div>
                  <Button
                    type="submit"
                    className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-serif"
                  >
                    <CalendarDays className="h-4 w-4 mr-2" /> Request Viewing
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
