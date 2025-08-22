import Image from "next/image"
import { Users, Award, MapPin, Leaf, ShieldCheck, Handshake, TrendingUp } from "lucide-react"

const teamMembers = [
  {
    name: "Karen Hermans",
    role: "Founder & Lead Consultant",
    bio: "With a passion for property and a deep love for the Western Cape, Karen founded Cedarwoods Realty to offer a more personal and trustworthy real estate experience. Her commitment to integrity and client satisfaction is the cornerstone of the agency.",
    imageUrl: "/placeholder.svg?height=150&width=150",
  },
  // Add more team members if available
]

const coreValuesData = [
  {
    icon: <ShieldCheck className="h-10 w-10 text-primary" />,
    title: "Integrity & Honesty",
    description:
      "Transparent, straightforward service in every interaction. We believe in building trust through clarity and ethical practices.",
  },
  {
    icon: <Handshake className="h-10 w-10 text-primary" />,
    title: "Personalised Service",
    description:
      "A boutique approach, tailoring our services to meet your unique needs and aspirations. You're not just a client; you're a valued partner.",
  },
  {
    icon: <MapPin className="h-10 w-10 text-primary" />,
    title: "Deep Local Knowledge",
    description: "Expert insights into the Southern Suburbs property market, ensuring you make informed decisions.",
  },
  {
    icon: <Award className="h-10 w-10 text-primary" />,
    title: "Professionalism",
    description: "Knowledgeable, ethical, and attentive service from our dedicated team of property experts.",
  },
  {
    icon: <TrendingUp className="h-10 w-10 text-primary" />,
    title: "Growth Through Relationships",
    description:
      "We focus on building lasting connections, believing that our reputation is earned through consistent, sincere service.",
  },
  {
    icon: <Leaf className="h-10 w-10 text-primary" />,
    title: "Natural Harmony",
    description:
      "Inspired by the enduring Cedarwood tree, we aim for a service that is grounded, calm, and organically aligned with your goals.",
  },
]

export default function AboutPage() {
  return (
    <div className="bg-brand-white">
      {/* Hero Section */}
      <section className="relative py-20 md:py-32 bg-secondary">
        <Image
          src="/placeholder.svg?height=400&width=1200"
          alt="Cedarwoods Realty - About Us"
          layout="fill"
          objectFit="cover"
          className="opacity-30"
        />
        <div className="container mx-auto px-4 md:px-6 text-center relative z-10">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 font-serif text-primary">About Cedarwoods Realty</h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto font-sans">
            Offering a boutique, personalised real estate experience rooted in trust, reliability, and an appreciation
            for nature, people, and place.
          </p>
        </div>
      </section>

      {/* Mission and Vision Section */}
      <section className="py-12 md:py-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-semibold mb-4 font-serif text-primary">Our Mission</h2>
              <p className="text-muted-foreground leading-relaxed mb-6 font-sans">
                To offer a boutique, personalised real estate experience rooted in trust, reliability, and an
                appreciation for nature, people, and place. Cedarwoods Realty provides clients with honest, professional
                guidance and the attentive service they deserve.
              </p>
              <Image
                src="/placeholder.svg?height=300&width=500"
                alt="Cedarwoods office interior"
                width={500}
                height={300}
                className="rounded-lg shadow-md object-cover"
              />
            </div>
            <div>
              <h2 className="text-3xl font-semibold mb-4 font-serif text-primary">Our Vision</h2>
              <p className="text-muted-foreground leading-relaxed mb-6 font-sans">
                To become the Western Cape's most trusted boutique real estate brand — one that is synonymous with
                personal service, deep knowledge of local property markets, and a legacy of client satisfaction.
              </p>
              <Image
                src="/placeholder.svg?height=300&width=500"
                alt="Cedarwoods team discussion"
                width={500}
                height={300}
                className="rounded-lg shadow-md object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Core Values Section */}
      <section className="py-12 md:py-20 bg-secondary">
        <div className="container mx-auto px-4 md:px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 font-serif text-primary">Our Core Values</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {coreValuesData.map((value) => (
              <div
                key={value.title}
                className="p-6 bg-brand-white rounded-lg shadow-md hover:shadow-lg transition-shadow text-center"
              >
                <div className="flex justify-center mb-4">{value.icon}</div>
                <h3 className="text-xl font-semibold mb-2 font-serif text-primary">{value.title}</h3>
                <p className="text-sm text-muted-foreground font-sans">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-12 md:py-20">
        <div className="container mx-auto px-4 md:px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 font-serif text-primary">Meet Our Team</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 justify-center">
            {teamMembers.map((member) => (
              <div key={member.name} className="bg-secondary p-6 rounded-lg shadow-md text-center">
                <Image
                  src={member.imageUrl || "/placeholder.svg"}
                  alt={member.name}
                  width={120}
                  height={120}
                  className="rounded-full mx-auto mb-4 border-2 border-primary"
                />
                <h3 className="text-xl font-semibold font-serif text-primary">{member.name}</h3>
                <p className="text-brand-green font-medium mb-2 font-sans">{member.role}</p>
                <p className="text-sm text-muted-foreground font-sans">{member.bio}</p>
              </div>
            ))}
            {/* Placeholder for more team members */}
            {teamMembers.length < 2 && (
              <div className="bg-secondary p-6 rounded-lg shadow-md text-center flex flex-col items-center justify-center">
                <Users className="h-16 w-16 text-primary mb-4" />
                <h3 className="text-xl font-semibold font-serif text-primary">More Experts Coming Soon</h3>
                <p className="text-sm text-muted-foreground font-sans">
                  Our dedicated team is growing to serve you better.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  )
}
