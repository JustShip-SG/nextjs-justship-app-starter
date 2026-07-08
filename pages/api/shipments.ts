import type { NextApiRequest, NextApiResponse } from 'next'
import db from '@/lib/db'
import type { Shipment } from '@/lib/types'

const CURRENT_USER_ID = 2

export default function handler(
  req: NextApiRequest,
  res: NextApiResponse<Shipment[]>
) {
  const shipments = db
    .prepare(
      `SELECT id, shippingDate, recipientName, recipientCountry, recipientAddress, status
       FROM shipments
       WHERE userId = ?
       ORDER BY id DESC`
    )
    .all(CURRENT_USER_ID) as Shipment[]

  res.status(200).json(shipments)
}
