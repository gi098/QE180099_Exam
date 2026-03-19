'use server'

import { revalidatePath } from 'next/cache'
import { createClient } from '@/utils/supabase/server'

export async function addResource(formData: FormData) {
  const supabase = createClient()

  const { data: userData, error: userError } = await supabase.auth.getUser()
  if (userError || !userData.user) {
    throw new Error("Unauthorized")
  }

  const title = formData.get('title') as string
  const link = formData.get('link') as string
  const category = formData.get('category') as string
  const file = formData.get('image') as File

  let imageUrl = null

  if (file && file.size > 0) {
    const fileExt = file.name.split('.').pop()
    const fileName = `${Math.random()}.${fileExt}`
    const filePath = `${userData.user.id}/${fileName}`

    const { error: uploadError } = await supabase.storage
      .from('resource-images')
      .upload(filePath, file)

    if (uploadError) {
      console.error("Upload error:", uploadError)
    } else {
      const { data: urlData } = supabase.storage
        .from('resource-images')
        .getPublicUrl(filePath)
      imageUrl = urlData.publicUrl
    }
  }

  const { error } = await supabase
    .from('resources')
    .insert([
      {
        title,
        link,
        category,
        image_url: imageUrl,
        user_id: userData.user.id
      }
    ])

  if (error) {
    console.error("Database error:", error)
    throw new Error(error.message)
  }

  revalidatePath('/')
}

export async function deleteResource(id: string) {
  const supabase = createClient()
  
  const { error } = await supabase
    .from('resources')
    .delete()
    .eq('id', id)

  if (error) {
    throw new Error(error.message)
  }

  revalidatePath('/')
}
