
import { supabase } from "../lib/supabase";

export async function getTechStack() {
  const { data, error } = await supabase
    .from('tech_stack')
    .select('*')
    .order('id', { ascending: true });

  if (error) throw error;
  return data;
}
