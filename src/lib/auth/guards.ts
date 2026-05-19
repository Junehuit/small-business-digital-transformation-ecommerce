import { redirect } from "next/navigation";
import { Role } from "@prisma/client";
import { getSession } from "@/lib/auth/session";

export async function requireMerchant() {
  const session = await getSession();
  if (!session) redirect("/login?next=/dashboard");
  if (session.role !== Role.MERCHANT && session.role !== Role.ADMIN) {
    redirect("/account/orders");
  }
  return session;
}

export async function requireCustomerAccount() {
  const session = await getSession();
  if (!session) redirect("/login?next=/account/orders");
  if (session.role !== Role.CUSTOMER) {
    redirect("/dashboard");
  }
  return session;
}
