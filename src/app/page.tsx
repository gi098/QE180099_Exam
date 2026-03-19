import Header from '@/components/Header'
import ResourceCard from '@/components/ResourceCard'
import AddResourceDialog from '@/components/AddResourceDialog'
import { createClient } from '@/utils/supabase/server'

export default async function Home() {
  const supabase = createClient()
  
  const { data: { user } } = await supabase.auth.getUser()
  
  const { data: resources, error } = await supabase
    .from('resources')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) {
    console.error("Error fetching resources:", error)
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Header />
      
      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Study Resources
            </h1>
            <p className="mt-2 text-lg text-gray-600">
              A curated list of resources for developers and students.
            </p>
          </div>
          {user && <AddResourceDialog />}
        </div>

        {!resources || resources.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-lg border border-dashed">
            <h3 className="text-lg font-medium text-gray-900">No resources yet</h3>
            <p className="mt-1 text-gray-500">
              Be the first to share a resource!
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {resources.map((resource) => (
              <ResourceCard 
                key={resource.id} 
                resource={resource} 
                currentUserId={user?.id}
              />
            ))}
          </div>
        )}
      </main>

      <footer className="bg-white border-t py-8">
        <div className="container mx-auto px-4 text-center text-gray-500 text-sm">
          &copy; {new Date().getFullYear()} StudyResources. FER202 Practical Exam.
        </div>
      </footer>
    </div>
  )
}
