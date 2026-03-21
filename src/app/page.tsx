import Header from '@/components/Header'
import { createClient } from '@/utils/supabase/server'
import RecipeCard from '@/components/RecipeCard'
import AddRecipeDialog from '@/components/AddRecipeDialog'

export default async function Home() {
  const supabase = createClient()
  
  const { data: { user } } = await supabase.auth.getUser()

  const { data: recipes, error } = await supabase
    .from('recipes')
    .select('*')
    .order('created_at', { ascending: false })

  const carouselImages = [
    "https://i.pinimg.com/1200x/81/2b/05/812b05d60a3e789c90a301700a4ee7ac.jpg",
    "https://i.pinimg.com/1200x/3c/a9/9a/3ca99a55d718100b7dc154093d704410.jpg",
    "https://i.pinimg.com/736x/25/bf/5a/25bf5a1de386a9ce2e69bd6d30035a58.jpg",
    "https://i.pinimg.com/1200x/de/86/b6/de86b6d072868942e97d61ebae7ef700.jpg",
  ]

  return (
    <div className="min-h-screen bg-[#fafafa] text-[#140f1e] flex flex-col relative overflow-hidden">
      <div className="relative z-10 flex-col flex min-h-screen">
        <Header />
      
        <div className="relative pt-20 pb-16 px-6">
          <div className="container mx-auto text-center space-y-6">
            <h1 className="text-6xl md:text-[5.5rem] leading-none font-serif text-[#140f1e] font-medium tracking-tight animate-in fade-in slide-in-from-bottom-4 duration-1000 mb-6">
              Recipe Haven
            </h1>
            <p className="text-lg md:text-xl text-gray-500 max-w-2xl mx-auto font-light leading-relaxed mb-6">
              Discover and manage your personal collection of favorite culinary inspirations.
            </p>
            {user && (
              <div className="pt-4 flex justify-center">
                <AddRecipeDialog />
              </div>
            )}
          </div>

          <div className="mt-20 relative w-full overflow-hidden flex max-w-[100vw]">
            <div className="flex w-max animate-marquee hover:[animation-play-state:paused] gap-6 px-3">
              {[...carouselImages, ...carouselImages].map((src, i) => (
                <div key={i} className="w-[300px] h-[220px] md:w-[420px] md:h-[300px] shrink-0 rounded-[2rem] overflow-hidden shadow-2xl shadow-black/10 border-[6px] border-white">
                  <img src={src} alt="Featured recipe" className="w-full h-full object-cover hover:scale-110 transition-transform duration-700 cursor-pointer" />
                </div>
              ))}
            </div>
            <div className="pointer-events-none absolute inset-y-0 left-0 w-[15%] lg:w-1/4 bg-gradient-to-r from-[#fafafa] to-transparent z-10"></div>
            <div className="pointer-events-none absolute inset-y-0 right-0 w-[15%] lg:w-1/4 bg-gradient-to-l from-[#fafafa] to-transparent z-10"></div>
          </div>
        </div>

        <main className="flex-1 container mx-auto px-6 py-12">
          {error ? (
              <div className="text-center py-20 bg-red-50 rounded-3xl border border-red-100">
                <p className="text-red-500 font-medium">Failed to load recipes. Please check your database connection.</p>
              </div>
          ) : recipes && recipes.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {recipes.map((recipe) => (
                <RecipeCard 
                  key={recipe.id} 
                  recipe={recipe} 
                  currentUserId={user?.id} 
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-32 bg-white rounded-3xl border border-gray-100 shadow-sm border-dashed">
              <h3 className="text-2xl font-serif font-medium text-gray-800">No recipes yet</h3>
              <p className="mt-2 text-gray-500">
                {user 
                  ? "Start by adding your first favorite recipe!" 
                  : "Sign in to start creating your personal recipe list."}
              </p>
            </div>
          )}
        </main>

        <footer className="bg-[#140f1e] text-white py-16 mt-20">
          <div className="container mx-auto px-6 text-center">
            <h3 className="text-2xl font-serif font-medium tracking-widest uppercase mb-6 text-white/95 drop-shadow-sm">Recipe Haven</h3>
            <div className="h-px w-24 bg-white/20 mx-auto mb-8"></div>
            <p className="text-gray-400 text-[13px] tracking-widest uppercase flex flex-col md:flex-row items-center justify-center gap-2 md:gap-4 md:divide-x md:divide-gray-600">
              <span className="pr-0 md:pr-4">&copy; {new Date().getFullYear()} Recipe Haven</span>
              <span className="pl-0 md:pl-4">Crafted with passion for culinary excellence</span>
            </p>
          </div>
        </footer>
      </div>
    </div>
  )
}
