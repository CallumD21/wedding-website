import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { getSessions } from "@/app/lib/actions";

export async function verifySession() {
  const session = (await cookies()).get("session")?.value;
  const found = session ? await getSessions(session) : [];

  if (found.length === 0 || found[0].expiryDate < new Date()) {
    redirect("/login");
  }
}

export function validateFunctionAccess<Args extends unknown[], Result>(
  action: (...args: Args) => Promise<Result>,
) {
  return async (...args: Args): Promise<Result> => {
    await verifySession();
    return action(...args);
  };
}