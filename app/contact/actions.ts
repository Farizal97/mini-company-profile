'use server'
import { createClient } from '@supabase/supabase-js'

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
)

export async function saveContact(payload: { name: string; email: string; message: string }) {
  const { data, error } = await supabase
    .from('contacts')
    .insert([payload])
    .select()

  if (error) {
    // INI PENTING: Supaya kita bisa baca error aslinya di terminal
    console.log("--- DETAIL ERROR SUPABASE ---");
    console.log("Pesan Error:", error.message);
    console.log("Kode Error:", error.code);
    console.log("-----------------------------");
    
    throw new Error(error.message); 
  }
  
  return data
}
