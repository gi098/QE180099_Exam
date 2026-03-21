'use server'

import { revalidatePath } from 'next/cache'
import { createClient } from '@/utils/supabase/server'

export async function addRecipe(formData: FormData) {
  const supabase = createClient()

  const { data: userData, error: userError } = await supabase.auth.getUser()
  if (userError || !userData.user) {
    throw new Error("Unauthorized")
  }

  const name = formData.get('name') as string
  const cooking_time = formData.get('cooking_time') as string
  const dietary_tag = formData.get('dietary_tag') as string
  const file = formData.get('image') as File

  let imageUrl = null

  if (file && file.size > 0) {
    const fileExt = file.name.split('.').pop()
    const fileName = `${Math.random()}.${fileExt}`
    const filePath = `${userData.user.id}/${fileName}`

    const { error: uploadError } = await supabase.storage
      .from('recipe-images')
      .upload(filePath, file)

    if (uploadError) {
      console.error("Upload error:", uploadError)
    } else {
      const { data: urlData } = supabase.storage
        .from('recipe-images')
        .getPublicUrl(filePath)
      imageUrl = urlData.publicUrl
    }
  }

  const { error } = await supabase
    .from('recipes')
    .insert([
      {
        name,
        cooking_time,
        dietary_tag,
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

export async function updateRecipe(id: string, formData: FormData) {
  const supabase = createClient()

  const { data: userData, error: userError } = await supabase.auth.getUser()
  if (userError || !userData.user) {
    throw new Error("Unauthorized")
  }

  const name = formData.get('name') as string
  const cooking_time = formData.get('cooking_time') as string
  const dietary_tag = formData.get('dietary_tag') as string
  const file = formData.get('image') as File

  let updateData: any = {
    name,
    cooking_time,
    dietary_tag,
  }

  if (file && file.size > 0) {
    const fileExt = file.name.split('.').pop()
    const fileName = `${Math.random()}.${fileExt}`
    const filePath = `${userData.user.id}/${fileName}`

    const { error: uploadError } = await supabase.storage
      .from('recipe-images')
      .upload(filePath, file)

    if (!uploadError) {
      const { data: urlData } = supabase.storage
        .from('recipe-images')
        .getPublicUrl(filePath)
      updateData.image_url = urlData.publicUrl
    }
  }

  const { error } = await supabase
    .from('recipes')
    .update(updateData)
    .eq('id', id)
    .eq('user_id', userData.user.id)

  if (error) {
    throw new Error(error.message)
  }

  revalidatePath('/')
}

export async function deleteRecipe(id: string) {
  const supabase = createClient()
  
  const { data: userData } = await supabase.auth.getUser()
  if (!userData.user) throw new Error("Unauthorized")

  const { error } = await supabase
    .from('recipes')
    .delete()
    .eq('id', id)
    .eq('user_id', userData.user.id)

  if (error) {
    throw new Error(error.message)
  }

  revalidatePath('/')
}
