export interface PropertyAgent {
  name: string
  phone: string
  email: string
  imageUrl: string
}

export interface Property {
  id: string
  title: string
  location: string
  price: string // Display price
  priceRaw: number // For sorting/filtering
  beds: number
  baths: number // Can be 2.5 for 2 bathrooms and a guest toilet
  sqft: number
  description: string
  features: string[]
  images: string[] // Array of image URLs
  agent: PropertyAgent
  tag?: string // e.g., Featured, New Listing, Sold
  status: "For Sale" | "For Rent" | "Sold"
  type: "House" | "Apartment" | "Townhouse" | "Vacant Land"
  dateAdded: string // YYYY-MM-DD
}
