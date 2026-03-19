'use client'

import { useState } from 'react'
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { PlusCircle, Upload } from 'lucide-react'
import { addResource } from '@/app/resources/actions'

export default function AddResourceDialog() {
  const [open, setOpen] = useState(false)
  const [loading, setLoading] = useState(false)

  const [fileName, setFileName] = useState<string | null>(null)

  async function handleSubmit(formData: FormData) {
    setLoading(true)
    try {
      await addResource(formData)
      setOpen(false)
      setFileName(null)
    } catch (error) {
      alert("Failed to add resource: " + (error as Error).message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger 
        render={
          <Button className="gap-2">
            <PlusCircle className="h-4 w-4" />
            Add Resource
          </Button>
        }
      />
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Add New Resource</DialogTitle>
          <DialogDescription>
            Share a helpful study resource with the community.
          </DialogDescription>
        </DialogHeader>
        <form action={handleSubmit}>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="title" className="text-right">
                Title
              </Label>
              <Input
                id="title"
                name="title"
                placeholder="Next.js Documentation"
                className="col-span-3"
                required
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="link" className="text-right">
                Link
              </Label>
              <Input
                id="link"
                name="link"
                type="url"
                placeholder="https://nextjs.org"
                className="col-span-3"
                required
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="category" className="text-right">
                Category
              </Label>
              <Input
                id="category"
                name="category"
                placeholder="Next.js, UI/UX, etc."
                className="col-span-3"
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="image" className="text-right">
                Image
              </Label>
              <div className="col-span-3 flex items-center gap-2">
                <Input
                  id="image"
                  name="image"
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files?.[0]
                    if (file) {
                      setFileName(file.name)
                    }
                  }}
                />
                <Button
                  type="button"
                  variant="outline"
                  className="w-full gap-2 text-muted-foreground justify-start"
                  onClick={() => document.getElementById('image')?.click()}
                >
                  <Upload className="h-4 w-4 shrink-0" />
                  <span className="truncate">{fileName || "Upload Image"}</span>
                </Button>
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button type="submit" disabled={loading}>
              {loading ? "Adding..." : "Add Resource"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
