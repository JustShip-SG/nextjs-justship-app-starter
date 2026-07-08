import { useEffect, useState } from 'react'
import type { User, Shipment } from '@/lib/types'
import StatusBadge from '@/components/StatusBadge'

const PAGE_SIZE = 5

export default function DashboardPage() {
  const [user, setUser] = useState<User | null>(null)
  const [shipments, setShipments] = useState<Shipment[]>([])
  const [loading, setLoading] = useState(true)
  const [loadingMore, setLoadingMore] = useState(false)
  const [hasMore, setHasMore] = useState(false)

  useEffect(() => {
    async function loadDashboard() {
      const [userRes, shipmentsRes] = await Promise.all([
        fetch('/api/user'),
        fetch(`/api/shipments?limit=${PAGE_SIZE}&offset=0`),
      ])
      const [userData, shipmentsData] = await Promise.all([
        userRes.json(),
        shipmentsRes.json(),
      ])
      setUser(userData)
      setShipments(shipmentsData.shipments)
      setHasMore(shipmentsData.hasMore)
      setLoading(false)
    }

    loadDashboard()
  }, [])

  async function handleShowOlderShipments() {
    setLoadingMore(true)
    const res = await fetch(
      `/api/shipments?limit=${PAGE_SIZE}&offset=${shipments.length}`
    )
    const data = await res.json()
    setShipments((prev) => [...prev, ...data.shipments])
    setHasMore(data.hasMore)
    setLoadingMore(false)
  }

  return (
    <main className="min-h-screen px-4 py-8 max-w-[46rem] mx-auto">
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

        {!loading && shipments.length === 0 && (
          <p className="text-gray-500">No shipments yet.</p>
        )}

        {!loading &&
          shipments.map((shipment) => (
            <div
              key={shipment.id}
              className="bg-gray-100 rounded shadow-md flex flex-col sm:flex-row sm:items-stretch"
            >
              <div className="flex flex-col text-gray-900 p-3 sm:flex-1">
                <span>Shipping ID: {shipment.id}</span>
                <span>Shipping Date: {shipment.shippingDate}</span>
                <span>Recipient Name: {shipment.recipientName}</span>
                <span>Recipient Country: {shipment.recipientCountry}</span>
                <span>Recipient Address: {shipment.recipientAddress}</span>
              </div>

              <div className="hidden sm:block sm:border-l sm:border-black" />

              <div className="flex justify-end px-1 pb-3 sm:justify-center sm:items-center sm:p-3 sm:w-64 sm:shrink-0">
                <StatusBadge status={shipment.status} />
              </div>
            </div>
          ))}
      </div>

      {!loading && hasMore && (
        <button
          onClick={handleShowOlderShipments}
          disabled={loadingMore}
          className="mt-4 bg-light-purple text-white font-bold px-4 py-2 rounded hover:bg-light-purple disabled:opacity-50"
        >
          {loadingMore ? 'Loading...' : 'Show Older Shipments'}
        </button>
      )}
    </main>
  )
}
