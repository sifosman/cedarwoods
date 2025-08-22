"use server"

import fs from "fs/promises"
import path from "path"
import { revalidatePath } from "next/cache"
import type { Property } from "@/types/property"
// For Vercel Blob (production solution)
// import { put } from "@vercel/blob"
// import { nanoid } from "nanoid" // For unique filenames with Vercel Blob

const dataFilePath = path.join(process.cwd(), "data/properties.json")

async function readProperties(): Promise<Property[]> {
  try {
    const jsonData = await fs.readFile(dataFilePath, "utf-8")
    return JSON.parse(jsonData) as Property[]
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") {
      // File doesn't exist, return empty array (it will be created on first write)
      return []
    }
    console.error("Error reading properties file:", error)
    return []
  }
}

async function writeProperties(properties: Property[]): Promise<void> {
  try {
    const jsonData = JSON.stringify(properties, null, 2)
    await fs.writeFile(dataFilePath, jsonData, "utf-8")
  } catch (error) {
    console.error("Error writing properties file:", error)
    throw new Error("Could not save properties.")
  }
}

export async function addPropertyAction(
  prevState: any,
  formData: FormData,
): Promise<{ success: boolean; message: string; propertyId?: string; errors?: Record<string, string> }> {
  try {
    const propertyId = Date.now().toString() // Generate ID upfront for image paths

    // --- Image Handling ---
    const imageFiles = formData.getAll("imageFiles") as File[]
    const imageUrls: string[] = []

    if (imageFiles && imageFiles.length > 0 && imageFiles[0].size > 0) {
      // Check if files were actually selected
      const propertyUploadDir = path.join(process.cwd(), "public", "uploads", "properties", propertyId)
      await fs.mkdir(propertyUploadDir, { recursive: true })

      for (const file of imageFiles) {
        if (file.size === 0) continue // Skip empty file objects if react-dropzone sends one initially

        const uniqueFilename = `${Date.now()}-${file.name.replace(/\s+/g, "_")}` // Simple unique name
        const filePath = path.join(propertyUploadDir, uniqueFilename)

        // Convert File to Buffer and write to disk
        const bytes = await file.arrayBuffer()
        const buffer = Buffer.from(bytes)
        await fs.writeFile(filePath, buffer)

        imageUrls.push(`/uploads/properties/${propertyId}/${uniqueFilename}`)

        // --- Vercel Blob Production Code (Example) ---
        // if (process.env.BLOB_READ_WRITE_TOKEN) {
        //   const blob = await put(`properties/${propertyId}/${nanoid()}_${file.name}`, file, {
        //     access: 'public',
        //     token: process.env.BLOB_READ_WRITE_TOKEN
        //   });
        //   imageUrls.push(blob.url);
        // } else {
        //   // Fallback for local dev if Blob token not set, or if not using Blob
        //   // This part is what we are doing above (writing to public/uploads)
        //   console.warn("BLOB_READ_WRITE_TOKEN not set. Storing image reference locally (not a public URL for production).")
        //   imageUrls.push(`/uploads/properties/${propertyId}/${uniqueFilename}`); // Placeholder if not using Blob
        // }
      }
    }
    // --- End Image Handling ---

    const rawBaths = formData.get("baths") as string
    const baths = Number.parseFloat(rawBaths)
    if (isNaN(baths)) {
      return { success: false, message: "Invalid value for baths.", errors: { baths: "Baths must be a valid number." } }
    }

    const newPropertyData = {
      title: formData.get("title") as string,
      location: formData.get("location") as string,
      price: formData.get("price") as string,
      priceRaw: Number.parseInt(formData.get("priceRaw") as string, 10),
      beds: Number.parseInt(formData.get("beds") as string, 10),
      baths: baths,
      sqft: Number.parseInt(formData.get("sqft") as string, 10),
      description: formData.get("description") as string,
      featuresString: formData.get("features") as string,
      status: formData.get("status") as Property["status"],
      type: formData.get("type") as Property["type"],
      tag: (formData.get("tag") as string) || undefined,
    }

    // Basic Validation
    const errors: Record<string, string> = {}
    if (!newPropertyData.title) errors.title = "Title is required."
    if (!newPropertyData.location) errors.location = "Location is required."
    if (!newPropertyData.price) errors.price = "Display Price is required."
    if (isNaN(newPropertyData.priceRaw) || newPropertyData.priceRaw <= 0)
      errors.priceRaw = "Numeric Price must be a positive number."
    if (isNaN(newPropertyData.beds) || newPropertyData.beds <= 0) errors.beds = "Beds must be a positive number."
    if (isNaN(newPropertyData.baths) || newPropertyData.baths <= 0) errors.baths = "Baths must be a positive number."
    if (isNaN(newPropertyData.sqft) || newPropertyData.sqft <= 0) errors.sqft = "Sqft must be a positive number."
    if (!newPropertyData.description) errors.description = "Description is required."

    if (Object.keys(errors).length > 0) {
      return { success: false, message: "Validation failed.", errors }
    }

    const properties = await readProperties()

    const propertyToSave: Property = {
      id: propertyId,
      title: newPropertyData.title,
      location: newPropertyData.location,
      price: newPropertyData.price,
      priceRaw: newPropertyData.priceRaw,
      beds: newPropertyData.beds,
      baths: newPropertyData.baths,
      sqft: newPropertyData.sqft,
      description: newPropertyData.description,
      features: newPropertyData.featuresString
        .split(",")
        .map((f) => f.trim())
        .filter((f) => f),
      images: imageUrls, // Use the processed image URLs
      status: newPropertyData.status,
      type: newPropertyData.type,
      tag: newPropertyData.tag,
      dateAdded: new Date().toISOString().split("T")[0],
      agent: {
        name: "Karen Hermans",
        phone: "+27 82 123 4567",
        email: "karen@cedarwoodsrealty.co.za",
        imageUrl: "/placeholder.svg?height=100&width=100",
      },
    }

    properties.push(propertyToSave)
    await writeProperties(properties)

    revalidatePath("/properties")
    revalidatePath(`/properties/${propertyToSave.id}`)
    revalidatePath("/admin/add-property")

    return { success: true, message: "Property added successfully!", propertyId: propertyToSave.id }
  } catch (error) {
    console.error("Add property error:", error)
    const errorMessage = error instanceof Error ? error.message : "An unknown error occurred."
    return { success: false, message: `Failed to add property: ${errorMessage}` }
  }
}

// getPropertiesAction and getPropertyByIdAction remain the same
export async function getPropertiesAction(): Promise<Property[]> {
  return await readProperties()
}

export async function getPropertyByIdAction(id: string): Promise<Property | undefined> {
  const properties = await readProperties()
  return properties.find((p) => p.id === id)
}
