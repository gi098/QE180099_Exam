import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { ExternalLink, Trash2 } from "lucide-react"
import { Button, buttonVariants } from "@/components/ui/button"
import { deleteResource } from "@/app/resources/actions"
import { cn } from "@/lib/utils"

interface Resource {
  id: string
  title: string
  link: string
  category?: string
  image_url?: string
  user_id: string
}

export default function ResourceCard({ resource, currentUserId }: { resource: Resource, currentUserId?: string }) {
  const isOwner = currentUserId === resource.user_id

  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow">
      <CardHeader className="flex flex-row items-center space-x-4 pb-2">
        <Avatar className="h-12 w-12 border">
          <AvatarImage src={resource.image_url} alt={resource.title} />
          <AvatarFallback>{resource.title.substring(0, 2).toUpperCase()}</AvatarFallback>
        </Avatar>
        <div className="flex-1 min-w-0">
          <CardTitle className="text-lg font-bold truncate">{resource.title}</CardTitle>
          <CardDescription className="truncate">
            {(() => {
              try {
                return new URL(resource.link).hostname
              } catch {
                return resource.link
              }
            })()}
          </CardDescription>
        </div>
      </CardHeader>
      <CardContent>
        {resource.category && (
          <Badge variant="secondary" className="mb-2">
            {resource.category}
          </Badge>
        )}
      </CardContent>
      <CardFooter className="flex justify-between items-center border-t bg-gray-50/50 px-4 py-3">
        <a 
          href={resource.link} 
          target="_blank" 
          rel="noopener noreferrer" 
          className={cn(buttonVariants({ variant: "ghost", size: "sm" }), "flex items-center")}
        >
          <ExternalLink className="mr-2 h-4 w-4" />
          Visit
        </a>
        {isOwner && (
          <form action={async () => {
              'use server'
              await deleteResource(resource.id)
            }}>
            <Button variant="ghost" size="sm" className="text-destructive hover:text-destructive hover:bg-destructive/10">
              <Trash2 className="h-4 w-4" />
            </Button>
          </form>
        )}
      </CardFooter>
    </Card>
  )
}
