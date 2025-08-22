"use client"

import { useFormState, useFormStatus } from "react-dom"
import { addPropertyAction } from "@/app/actions/property-actions"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ImageDropzone } from "@/components/image-dropzone" // Import the new component
import Link from "next/link"
import { useEffect, useRef } from "react"

const initialState = {
  message: "",
  success: false,
  propertyId: null,
  errors: null,
}

function SubmitButton() {
  const { pending } = useFormStatus()
  return (
    <Button
      type="submit"
      disabled={pending}
      className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-serif"
    >
      {pending ? "Adding Property..." : "Add Property"}
    </Button>
  )
}

export default function AddPropertyPage() {
  const [state, formAction] = useFormState(addPropertyAction, initialState)
  const formRef = useRef<HTMLFormElement>(null)

  useEffect(() => {
    if (state.success) {
      formRef.current?.reset()
      // Note: ImageDropzone state is internal, so it won't reset automatically with form.reset()
      // A more robust solution would involve a key prop on ImageDropzone tied to submission success, or a ref to call a reset method.
      // For now, manual removal of images from dropzone is needed after successful submission if user wants to add another.
    }
  }, [state.success])

  return (
    <div className="bg-secondary min-h-screen py-12">
      <div className="container mx-auto px-4 md:px-6 max-w-2xl">
        <Card className="shadow-xl bg-brand-white">
          <CardHeader>
            <CardTitle className="text-3xl font-serif text-primary">Add New Property</CardTitle>
            <CardDescription className="font-sans">
              Fill in the details below to list a new property. Drag and drop images or click to select.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form ref={formRef} action={formAction} className="space-y-6">
              {/* ... other form fields ... */}
              <div>
                <Label htmlFor="title" className="font-sans">
                  Title
                </Label>
                <Input id="title" name="title" required className="mt-1 font-sans" />
              </div>
              <div>
                <Label htmlFor="location" className="font-sans">
                  Location
                </Label>
                <Input id="location" name="location" required className="mt-1 font-sans" />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="price" className="font-sans">
                    Display Price (e.g., R 5,000,000)
                  </Label>
                  <Input id="price" name="price" required className="mt-1 font-sans" />
                </div>
                <div>
                  <Label htmlFor="priceRaw" className="font-sans">
                    Numeric Price (e.g., 5000000)
                  </Label>
                  <Input id="priceRaw" name="priceRaw" type="number" required className="mt-1 font-sans" />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <Label htmlFor="beds" className="font-sans">
                    Beds
                  </Label>
                  <Input id="beds" name="beds" type="number" required className="mt-1 font-sans" />
                </div>
                <div>
                  <Label htmlFor="baths" className="font-sans">
                    Baths
                  </Label>
                  <Input id="baths" name="baths" type="number" step="0.5" required className="mt-1 font-sans" />
                </div>
                <div>
                  <Label htmlFor="sqft" className="font-sans">
                    Sqft (m²)
                  </Label>
                  <Input id="sqft" name="sqft" type="number" required className="mt-1 font-sans" />
                </div>
              </div>
              <div>
                <Label htmlFor="description" className="font-sans">
                  Description
                </Label>
                <Textarea id="description" name="description" rows={4} required className="mt-1 font-sans" />
              </div>
              <div>
                <Label htmlFor="features" className="font-sans">
                  Features (comma-separated)
                </Label>
                <Input
                  id="features"
                  name="features"
                  placeholder="e.g., Swimming Pool, Garden, Mountain Views"
                  className="mt-1 font-sans"
                />
              </div>

              {/* Image Dropzone */}
              <div>
                <Label className="font-sans">Property Images</Label>
                <ImageDropzone name="imageFiles" /> {/* Use the name "imageFiles" for FormData */}
              </div>
              {/* Removed old comma-separated image URL input */}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="status" className="font-sans">
                    Status
                  </Label>
                  <Select name="status" defaultValue="For Sale">
                    <SelectTrigger className="mt-1 font-sans">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="For Sale">For Sale</SelectItem>
                      <SelectItem value="For Rent">For Rent</SelectItem>
                      <SelectItem value="Sold">Sold</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="type" className="font-sans">
                    Type
                  </Label>
                  <Select name="type" defaultValue="House">
                    <SelectTrigger className="mt-1 font-sans">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="House">House</SelectItem>
                      <SelectItem value="Apartment">Apartment</SelectItem>
                      <SelectItem value="Townhouse">Townhouse</SelectItem>
                      <SelectItem value="Vacant Land">Vacant Land</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div>
                <Label htmlFor="tag" className="font-sans">
                  Tag (Optional, e.g., Featured, New Listing)
                </Label>
                <Input id="tag" name="tag" className="mt-1 font-sans" />
              </div>
              <SubmitButton />
            </form>
            {state?.message && (
              <div
                className={`mt-4 text-sm p-3 rounded-md ${state.success ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}
              >
                {state.message}
                {state.success && state.propertyId && (
                  <Link href={`/properties/${state.propertyId}`} className="ml-2 font-semibold underline">
                    View Property
                  </Link>
                )}
              </div>
            )}
            {state?.errors && (
              <div className="mt-4 text-sm p-3 rounded-md bg-red-100 text-red-700">
                <p className="font-bold">Errors:</p>
                <ul className="list-disc list-inside">
                  {Object.entries(state.errors).map(([key, value]) => (
                    <li key={key}>{`${key}: ${value}`}</li>
                  ))}
                </ul>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
