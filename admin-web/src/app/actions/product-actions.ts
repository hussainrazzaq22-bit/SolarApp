'use server';

import { createClient } from '@/utils/supabase/server';
import { revalidatePath } from 'next/cache';

export async function createProduct(formData: FormData) {
  const supabase = await createClient();

  const name = formData.get('name') as string;
  const brand = formData.get('brand') as string;
  const price = parseFloat(formData.get('price') as string);
  const stockQuantity = parseInt(formData.get('stockQuantity') as string, 10);
  const description = formData.get('description') as string;
  const imageParams = formData.getAll('images') as File[];

  const sku = `SKU-${Date.now()}`; // Auto-generated for simplicity
  const imageUrls: string[] = [];

  // Upload Images
  for (const file of imageParams) {
    if (file && file.size > 0 && file.name !== 'undefined') {
      const fileExt = file.name.split('.').pop();
      const fileName = `${Date.now()}-${Math.random()}.${fileExt}`;

      const { data, error } = await supabase.storage
        .from('product-images')
        .upload(fileName, file);

      if (error) {
        console.error('Upload Error:', error);
        throw new Error('Image upload failed');
      }

      if (data) {
        const { data: publicUrlData } = supabase.storage
          .from('product-images')
          .getPublicUrl(data.path);
        imageUrls.push(publicUrlData.publicUrl);
      }
    }
  }

  const { error } = await supabase.from('products').insert([
    {
      sku,
      name,
      brand,
      price,
      stock_quantity: stockQuantity,
      description,
      images: imageUrls,
      is_active: true,
      is_deleted: false,
    },
  ]);

  if (error) {
    console.error('Insert Error:', error);
    throw new Error('Failed to create product');
  }

  revalidatePath('/dashboard/products');
  return { success: true };
}

export async function deleteProduct(id: string) {
  const supabase = await createClient();
  const { error } = await supabase
    .from('products')
    .update({ is_deleted: true, is_active: false })
    .eq('id', id);

  if (error) {
    throw new Error(error.message);
  }

  revalidatePath('/dashboard/products');
  return { success: true };
}
