import { useEffect, useState } from 'react'
import type { Shipment } from '@/pages/api/shipments'
import StatusBadge from '@/components/StatusBadge'

type User = {
  id: number
  name: string
  email: string
}

export default function DashboardPage() {
  const [user, setUser] = useState<User | null>(null)
  const [shipments, setShipments] = useState<Shipment[] | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function loadDashboard() {
      const [userRes, shipmentsRes] = await Promise.all([
        fetch('/api/user'),
        fetch('/api/shipments'),
      ])
      const [userData, shipmentsData] = await Promise.all([
        userRes.json(),
        shipmentsRes.json(),
      ])
      setUser(userData)
      setShipments(shipmentsData)
      setLoading(false)
    }

    loadDashboard()
  }, [])

  return (
    <main className="min-h-screen px-4 py-8 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-900">
        {user ? `Hello, ${user.name}!` : 'Hello!'}
      </h1>

      <h2 className="mt-6 text-xl font-semibold text-gray-900">Your Shipments:</h2>

      <div className="mt-4 flex flex-col gap-3">

        {/* loading skeleton during data fetching  */}
        {loading && (
          <>
            <div className="bg-gray-100 rounded-md p-4 shadow-md animate-pulse h-20" />
            <div className="bg-gray-100 rounded-md p-4 shadow-md animate-pulse h-20" />
            <div className="bg-gray-100 rounded-md p-4 shadow-md animate-pulse h-20" />
          </>
        )}

        {!loading && shipments?.length === 0 && (
          <p className="text-gray-500">No shipments yet.</p>
        )}

        {!loading &&
          shipments?.map((shipment) => (
            <div
              key={shipment.id}
              className="bg-gray-100 rounded shadow-md flex items-stretch"
            >
              <div className="flex flex-col text-gray-900 flex-1 p-3">
                <span>Shipping ID: {shipment.id}</span>
                <span>Shipping Date: {shipment.shippingDate}</span>
                <span>Recipient Name: {shipment.recipientName}</span>
                <span>Recipient Country: {shipment.recipientCountry}</span>
                <span>Recipient Address: {shipment.recipientAddress}</span>
              </div>

              <div className="border-l border-black" />

              <div className="flex items-center justify-center p-3 w-64 shrink-0">
                <StatusBadge status={shipment.status} />
              </div>
            </div>
          ))}
      </div>
    </main>
  )
}
