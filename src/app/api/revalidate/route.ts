import { revalidateTag } from 'next/cache'
import { type NextRequest, NextResponse } from 'next/server'
import { parseBody } from 'next-sanity/webhook'

export async function POST(req: NextRequest) {
  try {
    const { body, isValidSignature } = await parseBody<{ _type: string }>(
      req,
      process.env.SANITY_REVALIDATE_SECRET
    )

    if (!isValidSignature) {
      return new Response('Invalid signature', { status: 401 })
    }

    if (!body?._type) {
      return new Response('Bad Request', { status: 400 })
    }

    // Map Sanity types to tags for revalidation
    const tagMap: Record<string, string> = {
      restaurantInfo: 'restaurantInfo',
      homePage: 'homePage',
      aboutPage: 'aboutPage',
      menuPage: 'menuPage',
      reservationPage: 'reservationPage',
      contactPage: 'contactPage',
      galleryPage: 'galleryPage',
      menuItem: 'menuItem',
      menuCategory: 'menuCategory',
      galleryImage: 'galleryImage',
      teamMember: 'teamMember',
      testimonial: 'testimonial',
    }

    const tag = tagMap[body._type]
    if (tag) {
      (revalidateTag as any)(tag)
      console.log(`Revalidated tag: ${tag}`)
    }

    return NextResponse.json({ revalidated: true, now: Date.now() })
  } catch (err: any) {
    console.error(err)
    return new Response(err.message, { status: 500 })
  }
}
