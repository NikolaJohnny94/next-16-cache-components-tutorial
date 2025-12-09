import type { User } from '@/lib/types/users/user.type'

export const users: User[] = [
  {
    id: 1,
    name: 'Alice',
    sessionId: 'session_alice',
    preference: 'food',
  },
  {
    id: 2,
    name: 'Bob',
    sessionId: 'session_bob',
    preference: 'outdoors',
  },
  {
    id: 3,
    name: 'Charlie',
    sessionId: 'session_charlie',
    preference: 'technology',
  },
]
