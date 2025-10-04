import type { H3Event } from 'h3'
import { getCookie, deleteCookie } from 'h3'

export async function verifyState(event: H3Event, state: string) {
  const cookieState = getCookie(event, 'nuxt-auth-state')
  deleteCookie(event, 'nuxt-auth-state')
  if (!cookieState) {
    return false
  }
  return cookieState === state
}
