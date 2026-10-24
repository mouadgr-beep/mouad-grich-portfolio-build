import { createClient } from '@/lib/supabase/server'
import { SkillsManager } from '@/components/admin/skills-manager'
import type { Skill } from '@/lib/types'

export default async function AdminSkillsPage() {
  const supabase = await createClient()
  const { data: skills } = await supabase
    .from('skills')
    .select('*')
    .order('sort_order', { ascending: true })

  return <SkillsManager initialSkills={(skills as Skill[]) ?? []} />
}
