import 'server-only'
import { draftMode } from 'next/headers'
import { client } from './client'

export async function sanityFetch<T>({
  query,
  params = {},
  tags   = [],
}: {
  query:   string
  params?: Record<string, unknown>
  tags?:   string[]
}): Promise<T> {
  const { isEnabled } = await draftMode()
  return client.fetch<T>(query, params, {
    cache: isEnabled ? 'no-store' : 'force-cache',
    next:  { revalidate: isEnabled ? 0 : 3600, tags },
  })
}
