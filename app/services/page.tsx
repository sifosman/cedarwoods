import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle, Home, Key, DollarSign, Search, Users, MessageSquare } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

const services = [
  {
    icon: <Home className="h-12 w-12 text-primary mb-4" />,
    title: "Buying a Property",
    description:
      "Navigate the market with confidence. We provide personalized guidance, access to exclusive listings, and expert negotiation to help you find and secure your dream home in the Southern Suburbs.",
    link: "/contact?service=buying",
    image: "/placeholder.svg?height=300&width=400",
  },
  {
    icon: <DollarSign className="h-12 w-12 text-primary mb-4" />,
    title: "Selling Your Property",
    description:
      "Achieve the best possible outcome for your sale. Our strategic marketing, extensive network, and deep local knowledge ensure your property reaches the right buyers at the optimal price.",
    link: "/contact?service=selling",
    image: "/placeholder.svg?height=300&width=400",
  },
  {
    icon: <Key className="h-12 w-12 text-primary mb-4" />,
    title: "Renting & Letting",
    description:
      "Whether you're a landlord seeking reliable tenants or a tenant looking for the perfect rental, we offer comprehensive services to make the process seamless and stress-free.",
    link: "/contact?service=renting",
    image: "/placeholder.svg?height=300&width=400",
  },
  {
    icon: <Search className="h-12 w-12 text-primary mb-4" />,
    title: "Property Valuations",
    description:
      "Gain an accurate understanding of your property's current market value with our expert valuation services, based on thorough market analysis and local expertise.",
    link: "/contact?service=valuation",
    image: "/placeholder.svg?height=300&width=400",
  },
]

export default function ServicesPage() {
  return (
    <div className="bg-brand-white">
      <section className="py-16 md:py-24 bg-secondary">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h1 className="text-4xl md:text-5xl font-bold font-serif text-primary">Our Real Estate Services</h1>
          <p className="text-lg md:text-xl mt-4 max-w-3xl mx-auto text-muted-foreground font-sans">
            Cedarwoods Realty offers a comprehensive suite of services, delivered with a personal touch and unwavering
            professionalism.
          </p>
        </div>
      </section>

      <section className="py-12 md:py-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
            {services.map((service) => (
              <Card
                key={service.title}
                className="shadow-lg hover:shadow-xl transition-shadow duration-300 flex flex-col overflow-hidden"
              >
                <div className="relative h-60 w-full">
                  <Image
                    src={service.image || "/placeholder.svg"}
                    alt={service.title}
                    layout="fill"
                    objectFit="cover"
                  />
                </div>
                <CardHeader className="items-center text-center pt-6">
                  {service.icon}
                  <CardTitle className="text-2xl font-serif text-primary">{service.title}</CardTitle>
                </CardHeader>
                <CardContent className="text-center flex-grow">
                  <p className="text-muted-foreground mb-6 font-sans">{service.description}</p>
                </CardContent>
                <div className="p-6 bg-secondary/30 text-center">
                  <Button asChild className="bg-primary hover:bg-primary/90 text-primary-foreground font-serif">
                    <Link href={service.link}>Learn More</Link>
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Cedarwoods for your service needs */}
      <section className="py-12 md:py-20 bg-secondary">
        <div className="container mx-auto px-4 md:px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 font-serif text-primary">
            The Cedarwoods Difference
          </h2>
          <p className="text-lg text-muted-foreground text-center mb-12 max-w-3xl mx-auto font-sans">
            Our commitment to your success is rooted in our core values and personalised approach.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <Users className="h-12 w-12 text-primary mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2 font-serif text-primary">Client-Centric Approach</h3>
              <p className="text-sm text-muted-foreground font-sans">
                Your needs and goals are our top priority. We listen, understand, and tailor our services accordingly.
              </p>
            </div>
            <div className="text-center p-6">
              <MessageSquare className="h-12 w-12 text-primary mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2 font-serif text-primary">Transparent Communication</h3>
              <p className="text-sm text-muted-foreground font-sans">
                We keep you informed every step of the way, ensuring clarity and peace of mind throughout the process.
              </p>
            </div>
            <div className="text-center p-6">
              <CheckCircle className="h-12 w-12 text-primary mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2 font-serif text-primary">Results-Driven Strategy</h3>
              <p className="text-sm text-muted-foreground font-sans">
                Combining local expertise with effective strategies to deliver the best possible outcomes for you.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
