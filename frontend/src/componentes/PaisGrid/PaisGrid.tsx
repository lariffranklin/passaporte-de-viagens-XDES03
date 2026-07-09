"use client";

import { useRouter } from "next/navigation";
import { Pais } from "@/tipos/pais";
import { deletePais } from "@/services/pais.services";
import PaisCard from "../PaisCard/PaisCard";
import "@/componentes/PaisGrid/PaisGrid.css";

interface Props {
  paises: Pais[];
}

export default function PaisGrid({ paises }: Props) {

  const router = useRouter();

  async function handleDelete(id: number) {
    await deletePais(id);
    router.refresh();
  }

  if (paises.length === 0) {
    return (
      <p className="vazio">
        Sua lista está vazia. Clique em &quot;Explorar países&quot; e salve os seus favoritos!
      </p>
    );
  }

  const paisesMap = paises.map((p) => {
    return (
      <PaisCard
        key={p.id}
        pais={p}
        onDelete={handleDelete}
      />
    );
  });

  return (
    <div className="grid">
      {paisesMap}
    </div>
  );
}
