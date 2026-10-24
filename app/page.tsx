import { createClient } from '@/lib/supabase/server'
import { SmoothScroll } from '@/components/smooth-scroll'
import { Navbar } from '@/components/navbar'
import { Hero } from '@/components/hero'
import { About } from '@/components/about'
import { Skills } from '@/components/skills'
import { Projects } from '@/components/projects'
import { ExperienceSection } from '@/components/experience'
import { Contact } from '@/components/contact'
import { Footer } from '@/components/footer'
import type { Project, Experience, Skill } from '@/lib/types'

export default async function Home() {
  const supabase = await createClient()

  const [{ data: projects }, { data: experiences }, { data: skills }] = await Promise.all([
    supabase
      .from('projects')
      .select('*')
      .eq('published', true)
      .order('sort_order', { ascending: true }),
    supabase.from('experiences').select('*').order('sort_order', { ascending: true }),
    supabase.from('skills').select('*').order('sort_order', { ascending: true }),
  ])

  return (
    <SmoothScroll>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills skills={(skills as Skill[]) ?? []} />
        <Projects projects={(projects as Project[]) ?? []} />
        <ExperienceSection experiences={(experiences as Experience[]) ?? []} />
        <Contact />
      </main>
      <Footer />
    </SmoothScroll>
  )
}
