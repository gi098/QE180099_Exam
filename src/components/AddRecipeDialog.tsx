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
import { addRecipe } from '@/app/recipes/actions'
import { toast } from "sonner"

export default function AddRecipeDialog() {
  const [open, setOpen] = useState(false)
  const [loading, setLoading] = useState(false)
  const [fileName, setFileName] = useState<string | null>(null)

  async function handleSubmit(formData: FormData) {
    setLoading(true)
    try {
      await addRecipe(formData)
      toast.success("Recipe added successfully!")
      setOpen(false)
      setFileName(null)
    } catch (error) {
      toast.error("Failed to add recipe: " + (error as Error).message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger 
        render={
          <Button className="gap-2 bg-[#161224] hover:bg-[#2a2440] text-white rounded-full px-6 py-6 shadow-lg shadow-black/10 transition-all hover:scale-105 active:scale-95">
            <PlusCircle className="h-5 w-5" />
            Add Your Recipe
          </Button>
        }
      />
      <DialogContent className="sm:max-w-[425px] bg-white">
        <DialogHeader>
          <DialogTitle className="text-2xl font-serif">Add New Recipe</DialogTitle>
          <DialogDescription>
            Share your favorite culinary creation with the community.
          </DialogDescription>
        </DialogHeader>
        <form action={handleSubmit} className="space-y-6 pt-4">
          <div className="space-y-4">
            <div className="grid gap-2">
              <Label htmlFor="name">Recipe Name</Label>
              <Input
                id="name"
                name="name"
                placeholder="Spaghetti Carbonara"
                required
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="cooking_time">Cooking Time</Label>
              <Input
                id="cooking_time"
                name="cooking_time"
                placeholder="30 mins, 1 hour"
                required
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="dietary_tag">Dietary Tag (Optional)</Label>
              <Input
                id="dietary_tag"
                name="dietary_tag"
                placeholder="Vegan, Dessert, Quick Meal"
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="image">Recipe Image</Label>
              <div className="flex items-center gap-2">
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
                  required
                />
                <Button
                  type="button"
                  variant="outline"
                  className="w-full gap-2 text-muted-foreground justify-start border-dashed border-2 h-20"
                  onClick={() => document.getElementById('image')?.click()}
                >
                  <Upload className="h-5 w-5 shrink-0" />
                  <span className="truncate">{fileName || "Click to upload food thumbnail"}</span>
                </Button>
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button type="submit" disabled={loading} className="w-full bg-[#161224] hover:bg-[#2a2440] text-white font-medium h-11 text-[15px] rounded-xl shadow-md transition-all">
              {loading ? "Adding..." : "Add Recipe"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
