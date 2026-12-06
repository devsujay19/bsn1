import { cookies } from "next/headers";
import AdminDashboard from "@/components/admin/AdminDashboard";
import AdminSignIn from "@/components/admin/AdminSignIn";
import {
  ADMIN_SESSION_COOKIE,
  isValidAdminSession,
} from "@/lib/admin/auth";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const cookieStore = await cookies();
  const authenticated = isValidAdminSession(
    cookieStore.get(ADMIN_SESSION_COOKIE)?.value
  );

  return authenticated ? <AdminDashboard /> : <AdminSignIn />;
}
