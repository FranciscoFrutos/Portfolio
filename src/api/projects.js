import { supabase } from "../lib/supabase";

export async function getProjects() {
  const { data, error } = await supabase
    .from("projects")
    .select(`
      id,
      title,
      description,
      link,
      repo,
      preview,
      project_tech (
        tech_stack (
          id,
          name,
          icon
        )
      )
    `)
    .order("created_at", { ascending: false });

  if (error) {
    console.error(error);
    return [];
  }

  return data.map(project => ({
    ...project,
    stack: project.project_tech.map(pt => pt.tech_stack.name), 
  }));
}

export async function addProject(project) {
  await supabase.from("projects").insert([project]);
}

export async function deleteProject(id) {
  await supabase.from("projects").delete().eq("id", id);
}
