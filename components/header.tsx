import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Menu, TreePine } from "lucide-react" // Using TreePine as a placeholder logo icon

export default function Header() {
  const navItems = [
    { href: "/", label: "Home" },
    { href: "/properties", label: "Properties" },
    { href: "/about", label: "About Us" },
    { href: "/services", label: "Services" },
    { href: "/contact", label: "Contact" },
  ]

  return (
    <header className="sticky top-0 z-50 w-full border-b border-brand-grey/30 bg-brand-white/80 backdrop-blur-md">
      <div className="container mx-auto flex h-20 items-center justify-between px-4 md:px-6">
        <Link
          href="/"
          className="flex items-center gap-2 text-2xl font-bold text-primary hover:text-primary/80 transition-colors"
        >
          <TreePine className="h-8 w-8" />
          <span className="font-serif">Cedarwoods Realty</span>
        </Link>
        <nav className="hidden md:flex items-center gap-6">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="text-sm font-medium text-brand-black hover:text-primary transition-colors font-serif"
            >
              {item.label}
            </Link>
          ))}
          <Button asChild variant="outline" className="border-primary text-primary hover:bg-primary/10">
            <Link href="/contact#quote">Get a Valuation</Link>
          </Button>
        </nav>
        <div className="md:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" className="border-primary text-primary">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Toggle navigation menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="bg-brand-white">
              <div className="grid gap-4 p-4">
                <Link href="/" className="flex items-center gap-2 text-xl font-bold text-primary">
                  <TreePine className="h-7 w-7" />
                  <span className="font-serif">Cedarwoods Realty</span>
                </Link>
                <nav className="grid gap-2">
                  {navItems.map((item) => (
                    <Link
                      key={item.label}
                      href={item.href}
                      className="text-base font-medium text-brand-black hover:text-primary transition-colors py-2 font-serif"
                    >
                      {item.label}
                    </Link>
                  ))}
                </nav>
                <Button
                  asChild
                  variant="default"
                  className="bg-primary text-primary-foreground hover:bg-primary/90 w-full"
                >
                  <Link href="/contact#quote">Get a Valuation</Link>
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
