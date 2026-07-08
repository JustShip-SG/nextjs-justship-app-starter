import type { NextApiRequest, NextApiResponse } from 'next'
import db from '@/lib/db'

type User = {
  id: number
  name: string
  email: string
}

const CURRENT_USER_ID = 2

export default function handler(
  req: NextApiRequest,
  res: NextApiResponse<User>
) {
  const user = db
    .prepare('SELECT id, name, email FROM users WHERE id = ?')
    .get(CURRENT_USER_ID) as User

  res.status(200).json(user)
}
