import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { AUTH_COOKIE } from "@/lib/auth";

export default async function Home() {
  const cookieStore = await cookies();
  const isAuthed = Boolean(cookieStore.get(AUTH_COOKIE)?.value);
  redirect(isAuthed ? "/dashboard" : "/login");
}
