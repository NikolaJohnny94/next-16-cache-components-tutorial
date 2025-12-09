//Core
import { cookies } from 'next/headers'

export const authRepository = {
  async getSessionCookie(): Promise<string> {
    const cookie = await cookies()
    const cookieValue = cookie.get('session')
    return cookieValue?.value || 'guest'
  },
}
