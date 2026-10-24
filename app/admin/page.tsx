import { createClient } from '@/lib/supabase/server'
import { ProjectsManager } from '@/components/admin/projects-manager'
import type { Project } from '@/lib/types'

export default async function AdminProjectsPage() {
  const supabase = await createClient()
  const { data: projects } = await supabase
    .from('projects')
    .select('*')
    .order('sort_order', { ascending: true })

  return <ProjectsManager initialProjects={(projects as Project[]) ?? []} />
}
