export type User = {
  id: number
  name: string
  email: string
}

export type Shipment = {
  id: number
  shippingDate: string
  recipientName: string
  recipientCountry: string
  recipientAddress: string
  status: 'Pending Collection' | 'In Transit' | 'Delivered'
}

export type ShipmentsResponse = {
  shipments: Shipment[]
  hasMore: boolean
}
