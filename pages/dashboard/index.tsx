import { GetServerSideProps } from "next";
import { getUserData } from "@/services/getUserData";
import { getUserShipments } from "@/services/getUserShipments";
import { Shipment } from "../api/shipments";
import { User } from "../api/user";
import { useState } from "react";

type DashboardProps = {
  user: User | null;
  shipments: Shipment[] | null;
};

const USER = 2;

export const getServerSideProps: GetServerSideProps<
  DashboardProps
> = async () => {
  const user = await getUserData(USER);
  const shipments = await getUserShipments(USER);

  return {
    props: {
      user,
      shipments,
    },
  };
};

export default function DashboardPage({ user, shipments }: DashboardProps) {
  const [displayedCount, setDisplayedCount] = useState(5); // show first 5
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const shipmentCount = shipments?.length ?? 0;

  const getStatusColors = (status: string) => {
    switch (status) {
      case "Delivered":
        return { text: "#119b3fff" };
      case "In Transit":
        return { text: "#159acaff" };
      case "Pending Collection":
        return { text: "#ecc52aff" };
      default:
        return { text: "#000000" };
    }
  };

  const displayedShipments = shipments?.slice(0, displayedCount) ?? [];

  const handleShowMore = async () => {
    try {
      setError(null);
      setLoading(true);
      setDisplayedCount((prev) => prev + 5);
    } catch {
      setError("Failed to load older shipments");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen px-4 py-8 bg-slate-50">
      <section className="mx-auto max-w-5xl space-y-6">
        {user ? (
          <>
            <header>
              <h1 className="text-3xl font-bold">Hello, {user.name}</h1>
            </header>
            <h2 className="text-xl font-semibold">Your Shipments:</h2>

            {shipmentCount === 0 ? (
              <p className="rounded-lg bg-white p-6 text-slate-500 shadow">
                No shipments found
              </p>
            ) : (
              <>
                <ul className="space-y-4">
                  {displayedShipments.map((shipment) => {
                    const { text } = getStatusColors(shipment.status);
                    return (
                      <li
                        key={shipment.id}
                        className="rounded-xl border border-slate-200 bg-gray-200 p-5 shadow-lg"
                      >
                        <div className="grid gap-4 md:grid-cols-[minmax(0,1fr)_200px]">
                          <div className="space-y-1">
                            <p className="text-base">
                              <strong>Shipping ID:</strong> {shipment.id}
                            </p>
                            <p className="text-base">
                              <strong>Shipping Date:</strong>{" "}
                              {shipment.shippingDate}
                            </p>
                            <p className="text-base">
                              <strong>Recipient Name:</strong>{" "}
                              {shipment.recipientName}
                            </p>
                            <p className="text-base">
                              <strong>Recipient Country:</strong>{" "}
                              {shipment.recipientCountry}
                            </p>
                            <p className="text-base">
                              <strong>Recipient Address:</strong>{" "}
                              {shipment.recipientAddress}
                            </p>
                          </div>
                          <div className="flex items-center justify-center md:border-l border-gray-400">
                            <span
                              style={{
                                color: text,
                                fontWeight: 600,
                                fontSize: "1rem",
                              }}
                            >
                              {shipment.status}
                            </span>
                          </div>
                        </div>
                      </li>
                    );
                  })}
                </ul>

                {/* loading and error state */}
                {loading && (
                  <p className="text-center text-slate-600 mt-4">
                    Loading older shipments...
                  </p>
                )}
                {error && (
                  <p className="text-center text-red-600 mt-4">{error}</p>
                )}

                {!loading && displayedCount < shipmentCount && (
                  <div className="flex justify-left mt-6">
                    <button
                      onClick={handleShowMore}
                      className="px-5 py-2 rounded-lg bg-purple-600 text-white font-semibold hover:bg-purple-700 transition"
                    >
                      Show Older Shipments
                    </button>
                  </div>
                )}
              </>
            )}
          </>
        ) : (
          <header>
            <h1 className="text-3xl font-bold text-red-600">User not found</h1>
          </header>
        )}
      </section>
    </main>
  );
}
