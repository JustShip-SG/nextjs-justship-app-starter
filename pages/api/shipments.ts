import type { NextApiRequest, NextApiResponse } from 'next'
import db from '@/lib/db'
import type { Shipment, ShipmentsResponse } from '@/lib/types'

const CURRENT_USER_ID = 2
const DEFAULT_LIMIT = 5

export default function handler(
  req: NextApiRequest,
  res: NextApiResponse<ShipmentsResponse>
) {
  const limit = Number(req.query.limit) || DEFAULT_LIMIT
  const offset = Number(req.query.offset) || 0

  const rows = db
    .prepare(
      `SELECT id, shippingDate, recipientName, recipientCountry, recipientAddress, status
       FROM shipments
       WHERE userId = ?
       ORDER BY id DESC
       LIMIT ? OFFSET ?`
    )
    .all(CURRENT_USER_ID, limit + 1, offset) as Shipment[]

  const hasMore = rows.length > limit
  const shipments = hasMore ? rows.slice(0, limit) : rows

  res.status(200).json({ shipments, hasMore })
}
