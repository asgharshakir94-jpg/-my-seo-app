import { notFound, permanentRedirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'

export default async function RootSlugRedirect({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params

  if (!slug || slug.length > 200) notFound()

  const supabase = await createClient()
  const { data } = await supabase
    .from('campaigns')
    .select('slug')
    .eq('slug', slug)
    .in('status', ['approved', 'exported'])
    .maybeSingle()

  if (data?.slug) {
    permanentRedirect(`/blog/${data.slug}/`)
  }

  notFound()
}