import { Pais, CreatePaisDTO, UpdatePaisDTO } from "@/tipos/pais";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL;

export async function getPaises(cookieHeader?: string): Promise<Pais[]>
{
    const response = await fetch(`${API_URL}/paises`, {
        headers: {
            Cookie: cookieHeader ?? "",
        },
    });

    if (!response.ok) {
        throw new Error("Não autenticado");
    }

    return response.json();
}

export async function getPais(id: string, cookieHeader?: string): Promise<Pais>
{
    const response = await fetch(`${API_URL}/paises/${id}`, {
        headers: {
            Cookie: cookieHeader ?? "",
        },
    });

    if (!response.ok) {
        throw new Error("Não autenticado");
    }

    return response.json();
}

export async function createPais(pais: CreatePaisDTO): Promise<void>
{
    const response = await fetch(`${API_URL}/paises`, {
        method: "POST",
        credentials: "include",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(pais),
    });

    if (!response.ok) {
        throw new Error("Erro");
    }
}

export async function updatePais(id: number, pais: UpdatePaisDTO): Promise<void>
{
    const response = await fetch(`${API_URL}/paises/${id}`, {
        method: "PUT",
        credentials: "include",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(pais),
    });

    if (!response.ok) {
        throw new Error("Erro");
    }
}

export async function deletePais(id: number): Promise<void>
{
    await fetch(`${API_URL}/paises/${id}`, {
        method: "DELETE",
        credentials: "include",
    });
}
