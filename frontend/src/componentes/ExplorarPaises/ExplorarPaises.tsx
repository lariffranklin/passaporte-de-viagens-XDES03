"use client";

import { useState } from "react";
import Image from "next/image";
import { buscarPaises } from "@/services/worldbank.services";
import { createPais } from "@/services/pais.services";
import { Pais } from "@/tipos/pais";
import { toast } from "sonner";
import "@/app/explorar/explorar.css";

type PaisBusca = Omit<Pais, "id" | "anotacao">;

export default function ExplorarPaises() {

  const [termo, setTermo] = useState("");
  const [resultados, setResultados] = useState<PaisBusca[]>([]);

  async function handleBuscar(e: React.SyntheticEvent) {
    e.preventDefault();

    const paises = await buscarPaises(termo);

    if (paises.length === 0) {
      toast.error("Nenhum país encontrado");
    }

    setResultados(paises);
  }

  async function handleSalvar(pais: PaisBusca) {
    try {
      await createPais({ ...pais, anotacao: "" });
      toast.success(`${pais.nome} salvo na sua lista!`);
    } catch {
      toast.error("Erro ao salvar. Você está logada?");
    }
  }

  return (
    <main className="explorar">
      <h1>🔎 Explorar países</h1>
      <p>Busque países pelo nome (em inglês) e salve na sua lista</p>

      <form onSubmit={handleBuscar} className="busca">
        <input
          value={termo}
          onChange={(e) => setTermo(e.target.value)}
          placeholder="Ex: japan, brazil, italy"
        />
        <button>Buscar</button>
      </form>

      <div className="grid">
        {resultados.map((p) => (
          <div key={p.nome} className="card">
            <Image
              src={p.bandeira}
              alt={p.nome}
              width={320}
              height={200}
              className="card-img"
            />
            <div className="card-body">
              <h2>{p.nome}</h2>
              <p><strong>Capital:</strong> {p.capital}</p>
              <p><strong>Região:</strong> {p.regiao}</p>
            </div>
            <button className="btn-salvar" onClick={() => handleSalvar(p)}>
              + Salvar na minha lista
            </button>
          </div>
        ))}
      </div>
    </main>
  );
}
