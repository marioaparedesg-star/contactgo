import { NextRequest, NextResponse } from 'next/server'
import { CONTACTGO_INFO } from '@/lib/contactgo-policy'

export const dynamic = 'force-dynamic'

export function GET(request: NextRequest) {
  const incoming = new URL(request.url)
  const destination = new URL(CONTACTGO_INFO.contact.whatsappUrl)
  const message = incoming.searchParams.get('text')

  if (message) destination.searchParams.set('text', message)

  return NextResponse.redirect(destination)
}
