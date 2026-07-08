export default function DashboardPage() {
  return (
    <main className="min-h-screen px-4 py-8 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-900">Hello, Sam!</h1>

      <h2 className="mt-6 text-xl font-semibold text-gray-900">Your Shipments:</h2>

      <div className="mt-4 flex flex-col gap-4">
        <div className="bg-gray-100 rounded-md p-4 shadow-md">Shipment placeholder 1</div>
        <div className="bg-gray-100 rounded-md p-4 shadow-md">Shipment placeholder 2</div>
        <div className="bg-gray-100 rounded-md p-4 shadow-md">Shipment placeholder 3</div>
      </div>
    </main>
  )
}
