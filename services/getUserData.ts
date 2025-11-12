import { apiRequest } from "./util/apiRequest";
import { User } from "@/pages/api/user";

export async function getUserData(userId: number): Promise<User | null> {
  const user = await apiRequest<User>({
    path: `/api/user?id=${userId}`,
    method: "GET",
    sourceFunctionName: "getUserData",
  });
  return user;
}
