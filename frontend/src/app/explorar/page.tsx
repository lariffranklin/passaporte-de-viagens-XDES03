import ExplorarPaises from "@/componentes/ExplorarPaises/ExplorarPaises";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export default async function ExplorarPage() {

  const cookieStore = await cookies();

  const token = cookieStore.get("token");

  if (!token) {
    redirect("/login");
  }

  return <ExplorarPaises />;
}
