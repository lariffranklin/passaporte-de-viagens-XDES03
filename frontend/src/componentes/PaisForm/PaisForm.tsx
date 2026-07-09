"use client";

import "@/componentes/PaisForm/PaisForm.css";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Pais } from "@/tipos/pais";
import { updatePais } from "@/services/pais.services";
import { toast } from "sonner";

interface Props {
  pais: Pais;
}

export default function PaisForm({ pais }: Props) {
  const router = useRouter();

  const [anotacao, setAnotacao] = useState(pais.anotacao ?? "");

  async function handleSubmit(e: React.SyntheticEvent) {
    e.preventDefault();

    await updatePais(pais.id, {
      nome: pais.nome,
      bandeira: pais.bandeira,
      capital: pais.capital,
      regiao: pais.regiao,
      anotacao,
    });

    toast.success("Anotação salva");
    router.push("/");
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit} className="pais-form">
      <h1>Editar {pais.nome}</h1>
      <p><strong>Capital:</strong> {pais.capital}</p>
      <p><strong>Região:</strong> {pais.regiao}</p>

      <div className="form-input">
        <label>Minha anotação</label>
        <textarea
          value={anotacao}
          onChange={(e) => setAnotacao(e.target.value)}
          placeholder="Por que você quer visitar este país?"
          rows={4}
        />
      </div>

      <button type="submit">Salvar</button>
    </form>
  );
}
