//Data
import { users } from '@/lib/data/users/users.data'
//Utils
import { simulateDelay } from '@/lib/utils/common/common.util'
//Types
import type { User } from '@/lib/types/users/user.type'

export const usersRepository = {
  async getUserBySessionId(sessionId: string): Promise<User | null> {
    await simulateDelay(500)

    return users.find((u) => u.sessionId === sessionId) || null
  },
}
