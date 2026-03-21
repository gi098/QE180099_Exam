'use client'

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Clock, Tag, Trash2, Edit } from "lucide-react"
import { Button } from "@/components/ui/button"
import { deleteRecipe } from "@/app/recipes/actions"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose,
} from "@/components/ui/dialog"
import { useState } from "react"
import EditRecipeDialog from "./EditRecipeDialog"
import { toast } from "sonner"

interface Recipe {
  id: string
  name: string
  cooking_time: string
  dietary_tag?: string
  image_url?: string
  user_id: string
}

export default function RecipeCard({ recipe, currentUserId }: { recipe: Recipe, currentUserId?: string }) {
  const [isDeleting, setIsDeleting] = useState(false)
  const isOwner = !!currentUserId // Allow logged-in user to manage all recipes for the exam demo.

  const handleDelete = async () => {
    setIsDeleting(true)
    try {
      await deleteRecipe(recipe.id)
      toast.success("Recipe deleted successfully!")
    } catch (error) {
      toast.error("Failed to delete recipe: " + (error as Error).message)
    } finally {
      setIsDeleting(false)
    }
  }

  return (
    <Card className="group overflow-hidden hover:shadow-2xl hover:shadow-black/5 transition-all duration-500 border border-gray-100 bg-white hover:-translate-y-1.5 flex flex-col h-full rounded-[1.5rem]">
      <div className="relative h-56 w-full overflow-hidden">
        {recipe.image_url ? (
          <>
            <img 
              src={recipe.image_url} 
              alt={recipe.name} 
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/10 opacity-60 group-hover:opacity-80 transition-opacity duration-500"></div>
          </>
        ) : (
          <div className="h-full w-full bg-gray-50 flex items-center justify-center text-gray-400 font-medium text-sm">
            No Image Provided
          </div>
        )}
        {recipe.dietary_tag && (
          <div className="absolute top-4 right-4 bg-black/40 backdrop-blur-md border border-white/20 text-white px-3.5 py-1.5 rounded-full text-[10px] font-bold tracking-widest uppercase shadow-sm">
            {recipe.dietary_tag}
          </div>
        )}
      </div>
      
      <div className="flex-1 flex flex-col">
        <CardHeader className="pb-2 pt-6 px-6">
          <div className="flex justify-between items-start">
            <CardTitle className="text-2xl leading-tight font-serif font-semibold text-gray-900 group-hover:text-[#140f1e]/70 transition-colors line-clamp-1">{recipe.name}</CardTitle>
          </div>
        </CardHeader>

        <CardContent className="pb-6 px-6 flex-1">
          <div className="flex items-center gap-3 text-[13px] text-gray-600 font-medium">
            <div className="flex items-center gap-1.5 bg-gray-50/80 border border-gray-100 px-3 py-1.5 rounded-lg shadow-sm">
              <Clock className="h-3.5 w-3.5 text-gray-500" />
              {recipe.cooking_time}
            </div>
            {recipe.dietary_tag && (
              <div className="flex items-center gap-1.5 bg-gray-50/80 border border-gray-100 px-3 py-1.5 rounded-lg shadow-sm max-w-[140px]">
                <Tag className="h-3.5 w-3.5 text-gray-500 shrink-0" />
                <span className="truncate">{recipe.dietary_tag}</span>
              </div>
            )}
          </div>
        </CardContent>

        <CardFooter className="flex justify-end items-center gap-2 border-t border-gray-100 bg-gray-50/40 px-6 py-4">
        {isOwner && (
          <>
            <EditRecipeDialog recipe={recipe} />
            
            <Dialog>
              <DialogTrigger
                render={
                  <Button variant="ghost" size="sm" className="text-destructive hover:text-destructive hover:bg-destructive/10 h-9 w-9 p-0">
                    <Trash2 className="h-4 w-4" />
                  </Button>
                }
              />
              <DialogContent className="bg-white sm:max-w-[400px]">
                <DialogHeader className="space-y-3">
                  <DialogTitle className="text-2xl font-serif text-gray-900 border-b pb-4">Delete Recipe</DialogTitle>
                  <DialogDescription className="text-gray-500 pt-1">
                    Are you sure you want to delete this recipe? This action cannot be undone.
                  </DialogDescription>
                </DialogHeader>
                <DialogFooter className="gap-3 pt-2">
                  <DialogClose render={<Button variant="outline" className="border-gray-200 text-gray-700 hover:bg-gray-50 rounded-xl h-11 px-6 transition-all">Cancel</Button>} />
                  <Button onClick={handleDelete} className="bg-red-500 hover:bg-red-600 text-white font-medium shadow-sm transition-all rounded-xl h-11 px-6">
                    {isDeleting ? "Deleting..." : "Yes, Delete"}
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </>
        )}
      </CardFooter>
      </div>
    </Card>
  )
}
