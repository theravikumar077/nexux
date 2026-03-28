import { createClient } from '@/utils/supabase/server'
import { redirect } from 'next/navigation'
import { SettingsForm } from '@/components/profile/SettingsForm'

export default async function SettingsPage() {
    // const supabase = await createClient()
    // const { data: { user } } = await supabase.auth.getUser()

    // if (!user) {
    //     redirect('/login')
    // }

    /* const { data: profile } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', user.id)
        .single()
    */
    const profile = { id: 'mock-123', username: 'demo_user', full_name: 'Demo User', bio: 'This is a mock bio for demonstration.', avatar_url: null }

    return (
        <div className="container mx-auto px-4 py-12">
            <SettingsForm initialProfile={profile} />
        </div>
    )
}
