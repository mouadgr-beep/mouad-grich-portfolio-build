import { createClient } from '@/lib/supabase/server'
import { ExperienceManager } from '@/components/admin/experience-manager'
import type { Experience } from '@/lib/types'

export default async function AdminExperiencePage() {
  const supabase = await createClient()
  const { data: experiences } = await supabase
    .from('experiences')
    .select('*')
    .order('sort_order', { ascending: true })

  return <ExperienceManager initialExperiences={(experiences as Experience[]) ?? []} />
}
