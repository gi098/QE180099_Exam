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
import { Edit, Upload } from 'lucide-react'
import { updateRecipe } from '@/app/recipes/actions'
import { toast } from "sonner"

interface Recipe {
  id: string
  name: string
  cooking_time: string
  dietary_tag?: string
  image_url?: string
}

export default function EditRecipeDialog({ recipe }: { recipe: Recipe }) {
  const [open, setOpen] = useState(false)
  const [loading, setLoading] = useState(false)
  const [fileName, setFileName] = useState<string | null>(null)

  async function handleSubmit(formData: FormData) {
    setLoading(true)
    try {
      await updateRecipe(recipe.id, formData)
      toast.success("Recipe updated successfully!")
      setOpen(false)
      setFileName(null)
    } catch (error) {
      toast.error("Failed to update recipe: " + (error as Error).message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger 
        render={
          <Button variant="ghost" size="sm" className="h-9 w-9 p-0 hover:bg-gray-100">
            <Edit className="h-4 w-4" />
          </Button>
        }
      />
      <DialogContent className="sm:max-w-[425px] bg-white">
        <DialogHeader>
          <DialogTitle className="text-2xl font-serif">Edit Recipe</DialogTitle>
          <DialogDescription>
            Update your recipe details below.
          </DialogDescription>
        </DialogHeader>
        <form action={handleSubmit} className="space-y-6 pt-4">
          <div className="space-y-4">
            <div className="grid gap-2">
              <Label htmlFor="name">Recipe Name</Label>
              <Input
                id="name"
                name="name"
                defaultValue={recipe.name}
                required
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="cooking_time">Cooking Time</Label>
              <Input
                id="cooking_time"
                name="cooking_time"
                defaultValue={recipe.cooking_time}
                required
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="dietary_tag">Dietary Tag (Optional)</Label>
              <Input
                id="dietary_tag"
                name="dietary_tag"
                defaultValue={recipe.dietary_tag}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="image">Recipe Image (Optional - leave blank to keep current)</Label>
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
                />
                <Button
                  type="button"
                  variant="outline"
                  className="w-full gap-2 text-muted-foreground justify-start border-dashed border-2 h-20"
                  onClick={() => document.getElementById('image')?.click()}
                >
                  <Upload className="h-5 w-5 shrink-0" />
                  <span className="truncate">{fileName || "Click to change image"}</span>
                </Button>
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button type="submit" disabled={loading} className="w-full bg-[#161224] hover:bg-[#2a2440] text-white font-medium h-11 text-[15px] rounded-xl shadow-md transition-all">
              {loading ? "Updating..." : "Save Changes"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
