import { NextApiRequest, NextApiResponse } from "next";
import Database from "better-sqlite3";
import path from "path";

const dbPath = path.resolve(process.cwd(), "mydb.sqlite");

export type Shipment = {
  id: number;
  shippingDate: string;
  recipientName: string;
  recipientCountry: string;
  recipientAddress: string;
  status: string;
  userId: number;
};

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  const id = req.query.userId;

  if (!id) {
    return res.status(400).json({ message: "Missing ID" });
  }

  const db = new Database(dbPath, { readonly: true });

  const shipments = db
    .prepare("SELECT * FROM shipments WHERE userId = ?")
    .all(id) as Shipment[];
  db.close();

  return res.status(200).json(shipments);
}
