import { cookies } from "next/headers";
import { SESSION_COOKIE, verifySessionValue } from "@/lib/auth";

export async function isApiAdmin() {
  const cookieStore = await cookies();
  return Boolean(verifySessionValue(cookieStore.get(SESSION_COOKIE)?.value));
}
