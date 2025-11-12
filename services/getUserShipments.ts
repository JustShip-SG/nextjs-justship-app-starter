import { Shipment } from "@/pages/api/shipments";
import { apiRequest } from "./util/apiRequest";

export async function getUserShipments(
  userId: number,
): Promise<Shipment[] | null> {
    const shipments = await apiRequest<Shipment[]>({
      path: `/api/shipments?userId=${userId}`,
      method: "GET",
      sourceFunctionName: "getUserShipments",
    });
    return shipments;
}
