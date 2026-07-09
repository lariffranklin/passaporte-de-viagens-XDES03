"use client";

import Link from "next/link";
import { Pais } from "@/tipos/pais";
import "@/componentes/PaisCard/PaisCard.css";
import Image from "next/image";

interface PaisCardProps {
  pais: Pais;
  onDelete: (id: number) => void;
}

export default function PaisCard({ pais, onDelete }: PaisCardProps) {
  return (
    <div className="card">

      <Image
        src={pais.bandeira}
        alt={pais.nome}
        width={320}
        height={200}
        className="card-img"
      />

      <div className="card-body">
        <h2>{pais.nome}</h2>
        <p><strong>Capital:</strong> {pais.capital}</p>
        <p><strong>Região:</strong> {pais.regiao}</p>
        {pais.anotacao && <p className="anotacao">📝 {pais.anotacao}</p>}
      </div>

      <div className="btn-acoes">
        <Link href={`/paises/${pais.id}/editar`}>
          Editar
        </Link>

        <button onClick={() => onDelete(pais.id)}>
          Excluir
        </button>
      </div>
    </div>
  );
}
