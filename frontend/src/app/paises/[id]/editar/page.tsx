import PaisForm from "@/componentes/PaisForm/PaisForm";
import { getPais } from "@/services/pais.services";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

interface Props {
  params: Promise<{
    id: string;
  }>;
}

export default async function EditarPaisPage({ params }: Props) {
  const { id } = await params;

  const cookieStore = await cookies();
  const cookieHeader = cookieStore.toString();

  const token = cookieStore.get("token");

  if (!token) {
    redirect("/login");
  }

  const pais = await getPais(id, cookieHeader);

  return (
    <>
      <PaisForm pais={pais} />
    </>
  );
}
