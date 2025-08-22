"use client"

import { useCallback, useState, useEffect } from "react"
import { useDropzone, type FileWithPath } from "react-dropzone"
import { Button } from "@/components/ui/button"
import { XCircle, UploadCloud, ImageIcon } from "lucide-react"
import Image from "next/image"

interface ImageDropzoneProps {
  name: string
  initialFileUrls?: string[] // For potential edit functionality later
  onFilesChange?: (files: File[]) => void // If parent needs direct access to File objects
}

interface MyFile extends FileWithPath {
  preview?: string
  isUploaded?: boolean // To distinguish between new files and existing URLs
  url?: string // For existing URLs
}

export function ImageDropzone({ name, initialFileUrls = [], onFilesChange }: ImageDropzoneProps) {
  const [files, setFiles] = useState<MyFile[]>(() =>
    initialFileUrls.map(
      (url, index) =>
        ({
          name: `image-${index}`,
          preview: url,
          isUploaded: true,
          url: url,
        }) as MyFile,
    ),
  )

  const onDrop = useCallback(
    (acceptedFiles: FileWithPath[]) => {
      const newFiles = acceptedFiles.map((file) =>
        Object.assign(file, {
          preview: URL.createObjectURL(file),
          isUploaded: false,
        }),
      )
      setFiles((prevFiles) => {
        const updatedFiles = [...prevFiles.filter((f) => f.isUploaded), ...newFiles] // Keep uploaded, add new
        if (onFilesChange) {
          onFilesChange(updatedFiles.filter((f) => !f.isUploaded) as File[])
        }
        return updatedFiles
      })
    },
    [onFilesChange],
  )

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      "image/*": [".jpeg", ".jpg", ".png", ".gif", ".webp"],
    },
    multiple: true,
  })

  const removeFile = (fileToRemove: MyFile) => {
    setFiles((prevFiles) => {
      const updatedFiles = prevFiles.filter((file) => file !== fileToRemove)
      if (fileToRemove.preview && !fileToRemove.isUploaded) {
        URL.revokeObjectURL(fileToRemove.preview) // Clean up object URL
      }
      if (onFilesChange) {
        onFilesChange(updatedFiles.filter((f) => !f.isUploaded) as File[])
      }
      return updatedFiles
    })
  }

  useEffect(() => {
    // Revoke data uris on component unmount
    return () =>
      files.forEach((file) => {
        if (file.preview && !file.isUploaded) URL.revokeObjectURL(file.preview)
      })
  }, [files])

  return (
    <div>
      <div
        {...getRootProps()}
        className={`p-6 border-2 border-dashed rounded-lg cursor-pointer transition-colors
        ${isDragActive ? "border-primary bg-primary/10" : "border-brand-grey/50 hover:border-primary/70"}`}
      >
        {/* Pass input props to a hidden file input. This input will be part of the form. */}
        <input {...getInputProps({ name })} />
        <div className="flex flex-col items-center justify-center text-center">
          <UploadCloud className={`w-12 h-12 mb-3 ${isDragActive ? "text-primary" : "text-muted-foreground"}`} />
          {isDragActive ? (
            <p className="text-primary font-semibold">Drop the images here ...</p>
          ) : (
            <p className="text-muted-foreground font-sans">Drag & drop some images here, or click to select images</p>
          )}
          <p className="text-xs text-muted-foreground mt-1 font-sans">.jpeg, .jpg, .png, .gif, .webp accepted</p>
        </div>
      </div>

      {files.length > 0 && (
        <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {files.map((file, index) => (
            <div key={file.name + index} className="relative group aspect-square border rounded-md overflow-hidden">
              {file.preview ? (
                <Image
                  src={file.preview || "/placeholder.svg"}
                  alt={file.name || `preview ${index}`}
                  layout="fill"
                  objectFit="cover"
                  onLoad={() => {
                    // if (!file.isUploaded) URL.revokeObjectURL(file.preview!) // Revoke after load for performance
                  }}
                />
              ) : (
                <div className="w-full h-full bg-muted flex items-center justify-center">
                  <ImageIcon className="w-12 h-12 text-muted-foreground" />
                </div>
              )}
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <Button
                  type="button"
                  variant="destructive"
                  size="icon"
                  onClick={() => removeFile(file)}
                  className="rounded-full"
                  aria-label="Remove image"
                >
                  <XCircle className="w-5 h-5" />
                </Button>
              </div>
              {!file.isUploaded && (
                <div
                  className="absolute bottom-0 left-0 right-0 bg-black/70 text-white text-xs p-1 truncate"
                  title={file.name}
                >
                  {file.name}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
