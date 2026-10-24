import { createClient } from '@/lib/supabase/server'
import { MessagesManager } from '@/components/admin/messages-manager'
import type { Message } from '@/lib/types'

export default async function AdminMessagesPage() {
  const supabase = await createClient()
  const { data: messages } = await supabase
    .from('messages')
    .select('*')
    .order('created_at', { ascending: false })

  return <MessagesManager initialMessages={(messages as Message[]) ?? []} />
}
