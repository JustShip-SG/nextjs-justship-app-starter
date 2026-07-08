import type { NextApiRequest, NextApiResponse } from 'next'
import db from '@/lib/db'

export type Shipment = {
  id: number
  shippingDate: string
  recipientName: string
  recipientCountry: string
  recipientAddress: string
  status: 'Pending Collection' | 'In Transit' | 'Delivered'
}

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
       ORDER BY shippingDate DESC`
    )
    .all(CURRENT_USER_ID) as Shipment[]

  res.status(200).json(shipments)
}
