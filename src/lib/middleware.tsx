import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
  const host = request.headers.get('host') || ''
  const subdomain = host.split('.')[0]

  const response = NextResponse.next()
  response.headers.set('x-subdomain', subdomain)

  return response
}