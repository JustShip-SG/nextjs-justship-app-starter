import { NextApiRequest, NextApiResponse } from "next";
import Database from "better-sqlite3";
import path from "path";

const dbPath = path.resolve(process.cwd(), "mydb.sqlite");

export type User = {
  id: number;
  name: string;
  email: string;
};

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  // get user id from query string
  const id = req.query.id;

  if (!id) {
    return res.status(400).json({ message: "Missing ID" });
  }

  const db = new Database(dbPath, { readonly: true });

  const user = db
    .prepare("SELECT id, name, email FROM users WHERE id = ?")
    .get(id) as User | undefined;

  db.close();

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }
  return res.status(200).json(user);
}
