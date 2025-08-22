import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { MapPin, Phone, Mail, Building } from "lucide-react"

export default function ContactPage() {
  return (
    <div className="bg-secondary">
      <section className="py-16 md:py-24 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h1 className="text-4xl md:text-5xl font-bold font-serif">Get in Touch</h1>
          <p className="text-lg md:text-xl mt-4 max-w-2xl mx-auto font-sans">
            We're here to help with all your property needs. Reach out to us today for personalised service and expert
            advice.
          </p>
        </div>
      </section>

      <section className="py-12 md:py-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-12 items-start">
            {/* Contact Form */}
            <Card className="shadow-xl bg-brand-white">
              <CardHeader>
                <CardTitle className="text-2xl font-serif text-primary">Send Us a Message</CardTitle>
              </CardHeader>
              <CardContent>
                <form className="space-y-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-muted-foreground font-sans">
                      Full Name
                    </label>
                    <Input id="name" type="text" placeholder="John Doe" className="mt-1 font-sans" />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-muted-foreground font-sans">
                      Email Address
                    </label>
                    <Input id="email" type="email" placeholder="you@example.com" className="mt-1 font-sans" />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-muted-foreground font-sans">
                      Phone Number (Optional)
                    </label>
                    <Input id="phone" type="tel" placeholder="+27 12 345 6789" className="mt-1 font-sans" />
                  </div>
                  <div>
                    <label htmlFor="subject" className="block text-sm font-medium text-muted-foreground font-sans">
                      Subject
                    </label>
                    <Input
                      id="subject"
                      type="text"
                      placeholder="e.g., Property Inquiry, Valuation Request"
                      className="mt-1 font-sans"
                    />
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-muted-foreground font-sans">
                      Your Message
                    </label>
                    <Textarea
                      id="message"
                      rows={5}
                      placeholder="Tell us how we can help..."
                      className="mt-1 font-sans"
                    />
                  </div>
                  <div>
                    <Button
                      type="submit"
                      size="lg"
                      className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-serif"
                    >
                      Send Message
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>

            {/* Contact Details & Map */}
            <div className="space-y-8">
              <Card className="shadow-xl bg-brand-white">
                <CardHeader>
                  <CardTitle className="text-2xl font-serif text-primary">Contact Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-start gap-3">
                    <Building className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                    <div>
                      <h3 className="font-semibold font-sans text-brand-black">Cedarwoods Realty</h3>
                      <p className="text-muted-foreground font-sans">Your Trusted Partner in Property</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                    <div>
                      <h3 className="font-semibold font-sans text-brand-black">Our Location</h3>
                      <p className="text-muted-foreground font-sans">
                        Based in the Southern Suburbs, Cape Town, Western Cape, South Africa
                      </p>
                      <p className="text-sm text-muted-foreground font-sans">(Meetings by appointment)</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Phone className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                    <div>
                      <h3 className="font-semibold font-sans text-brand-black">Call Us</h3>
                      <a
                        href="tel:+27000000000"
                        className="text-muted-foreground hover:text-primary transition-colors font-sans"
                      >
                        (+27) Placeholder Phone
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Mail className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                    <div>
                      <h3 className="font-semibold font-sans text-brand-black">Email Us</h3>
                      <a
                        href="mailto:info@cedarwoodsrealty.co.za"
                        className="text-muted-foreground hover:text-primary transition-colors font-sans"
                      >
                        info@cedarwoodsrealty.co.za
                      </a>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Map Placeholder */}
              <Card className="shadow-xl bg-brand-white">
                <CardHeader>
                  <CardTitle className="text-2xl font-serif text-primary">Find Us</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="aspect-video bg-muted rounded-lg flex items-center justify-center">
                    <p className="text-muted-foreground font-sans">Google Maps Placeholder</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
