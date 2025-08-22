import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { MapPin, Filter } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { getPropertiesAction } from "@/app/actions/property-actions"
import type { Property } from "@/types/property"

export default async function PropertiesPage() {
  const allProperties: Property[] = await getPropertiesAction()
  return (
    <div className="bg-secondary min-h-screen">
      <section className="py-8 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h1 className="text-4xl font-bold font-serif">Our Properties</h1>
          <p className="text-lg mt-2 font-sans">
            Explore our curated selection of homes in Cape Town's Southern Suburbs.
          </p>
        </div>
      </section>

      {/* Filters Section */}
      <section className="py-8 sticky top-20 bg-secondary z-10 shadow-sm">
        <div className="container mx-auto px-4 md:px-6">
          <Card>
            <CardContent className="pt-6">
              <form className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-end">
                <div>
                  <Label htmlFor="search-term" className="font-sans">
                    Keyword Search
                  </Label>
                  <Input id="search-term" placeholder="e.g., Pool, Garden, Modern" className="font-sans mt-1" />
                </div>
                <div>
                  <Label htmlFor="filter-location" className="font-sans">
                    Location
                  </Label>
                  <Select>
                    <SelectTrigger id="filter-location" className="font-sans mt-1">
                      <SelectValue placeholder="All Suburbs" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Suburbs</SelectItem>
                      <SelectItem value="newlands">Newlands</SelectItem>
                      <SelectItem value="rondebosch">Rondebosch</SelectItem>
                      <SelectItem value="claremont">Claremont</SelectItem>
                      <SelectItem value="kenilworth">Kenilworth</SelectItem>
                      <SelectItem value="wynberg">Wynberg</SelectItem>
                      <SelectItem value="pinelands">Pinelands</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="filter-beds" className="font-sans">
                    Bedrooms
                  </Label>
                  <Select>
                    <SelectTrigger id="filter-beds" className="font-sans mt-1">
                      <SelectValue placeholder="Any" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="any">Any</SelectItem>
                      <SelectItem value="1">1+</SelectItem>
                      <SelectItem value="2">2+</SelectItem>
                      <SelectItem value="3">3+</SelectItem>
                      <SelectItem value="4">4+</SelectItem>
                      <SelectItem value="5">5+</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <Button
                  type="submit"
                  size="lg"
                  className="bg-primary hover:bg-primary/90 text-primary-foreground w-full font-serif"
                >
                  <Filter className="mr-2 h-5 w-5" /> Apply Filters
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Property Grid */}
      <section className="py-10">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {allProperties && allProperties.length > 0 ? (
              allProperties.map((property) => (
                <Card
                  key={property.id}
                  className="overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 flex flex-col bg-brand-white"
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
                      <div
                        className={`absolute top-4 left-4 text-accent-foreground px-3 py-1 text-xs font-semibold rounded font-sans ${property.tag === "Luxury" ? "bg-brand-black" : "bg-accent"}`}
                      >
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
              <p className="col-span-full text-center text-muted-foreground font-sans">No properties found.</p>
            )}
          </div>
          {/* Placeholder for Pagination */}
          <div className="mt-12 text-center">
            <Button variant="outline" className="mr-2 font-sans">
              Previous
            </Button>
            <Button variant="outline" className="font-sans">
              Next
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
