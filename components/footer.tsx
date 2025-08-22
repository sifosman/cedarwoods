import Link from "next/link"
import { TreePine, MapPin, Phone, Mail } from "lucide-react"

export default function Footer() {
  const currentYear = new Date().getFullYear()
  return (
    <footer className="bg-secondary text-brand-black border-t border-brand-grey/20">
      <div className="container mx-auto px-4 py-12 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8">
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2 text-2xl font-bold text-primary">
              <TreePine className="h-8 w-8" />
              <span className="font-serif">Cedarwoods Realty</span>
            </Link>
            <p className="text-sm text-muted-foreground font-sans">
              Rooted in Trust. Grown with Care. <br />
              Your boutique real estate partner in Cape Town.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-3 font-serif text-primary">Quick Links</h3>
            <ul className="space-y-2 text-sm font-sans">
              <li>
                <Link href="/properties" className="hover:text-primary transition-colors">
                  Properties
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-primary transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-primary transition-colors">
                  Our Services
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-primary transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-primary transition-colors">
                  Blog
                </Link>
              </li>{" "}
              {/* Added Blog link */}
              <li>
                <Link href="/admin/add-property" className="hover:text-primary transition-colors">
                  Add Property (Admin)
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-3 font-serif text-primary">Contact Us</h3>
            <ul className="space-y-2 text-sm font-sans text-muted-foreground">
              <li className="flex items-start gap-2">
                <MapPin className="h-5 w-5 mt-0.5 text-primary flex-shrink-0" />
                <span>Southern Suburbs, Cape Town, Western Cape, South Africa</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-5 w-5 text-primary flex-shrink-0" />
                <a href="tel:+27000000000" className="hover:text-primary transition-colors">
                  (+27) Placeholder Phone
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-5 w-5 text-primary flex-shrink-0" />
                <a href="mailto:info@cedarwoodsrealty.co.za" className="hover:text-primary transition-colors">
                  info@cedarwoodsrealty.co.za
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-3 font-serif text-primary">Legal</h3>
            <ul className="space-y-2 text-sm font-sans">
              <li>
                <Link href="/privacy-policy" className="hover:text-primary transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms-of-service" className="hover:text-primary transition-colors">
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-12 border-t border-brand-grey/20 pt-8 text-center">
          <p className="text-xs text-muted-foreground font-sans">
            &copy; {currentYear} Cedarwoods Realty. All rights reserved. Prepared by Karen Hermans.
          </p>
          <p className="text-xs text-muted-foreground font-sans mt-1">Website by v0.</p>
        </div>
      </div>
    </footer>
  )
}
