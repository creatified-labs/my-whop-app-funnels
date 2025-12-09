import { headers } from "next/headers";
import { whopsdk } from "@/lib/whop-sdk";

export async function requireWhopUser() {
  const { userId } = await whopsdk.verifyUserToken(await headers());
  return { userId };
}
