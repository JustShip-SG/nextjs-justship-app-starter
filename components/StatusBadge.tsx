import type { Shipment } from '@/pages/api/shipments'

const STATUS_STYLES: Record<Shipment['status'], string> = {
  'Pending Collection': 'text-yellow-600',
  'In Transit': 'text-blue-600',
  'Delivered': 'text-green-600',
}

export default function StatusBadge({ status }: { status: Shipment['status'] }) {
  return (
    <span
      className={`rounded-full px-3 py-1 text-base font-bold whitespace-nowrap ${STATUS_STYLES[status]}`}
    >
      {status}
    </span>
  )
}
