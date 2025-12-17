import { createClient } from '@/utils/supabase/server'
import { logout } from '@/actions/auth'

export default async function DashboardPage() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  const { data: announcements } = await supabase
    .from('announcements')
    .select('*')
    .order('created_at', { ascending: false })

  return (
    <div className="p-8 space-y-6">
      <div className="flex justify-between">
        <h1 className="text-xl font-bold">Welcome, {user?.email}</h1>
        <form action={logout}>
          <button className="text-red-600">Logout</button>
        </form>
      </div>

      <div className="grid gap-4">
        {announcements?.map((item) => (
          <div key={item.id} className="border p-4 rounded">
            <h2 className="font-semibold">{item.title}</h2>
            <p className="text-sm text-gray-600">{item.content}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
