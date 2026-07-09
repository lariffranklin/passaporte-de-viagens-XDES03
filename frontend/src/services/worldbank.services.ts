import { Pais } from "@/tipos/pais";

// A World Bank devolve muitos campos; pegamos só os que usamos.
// A bandeira montamos a partir do codigo do pais (iso2Code) usando o flagcdn.
interface WorldBankCountry {
    name: string;
    iso2Code: string;
    capitalCity: string;
    region: { value: string };
}

const API_URL = "https://api.worldbank.org/v2/country?format=json&per_page=300";

export async function buscarPaises(termo: string): Promise<Omit<Pais, "id" | "anotacao">[]>
{
    const response = await fetch(API_URL);

    if (!response.ok) {
        return [];
    }

    const dados = await response.json();

    // A resposta vem como [metadados, [lista de paises]]
    const lista: WorldBankCountry[] = dados[1];

    return lista
        .filter((c) =>
            c.capitalCity !== "" &&
            c.name.toLowerCase().includes(termo.toLowerCase())
        )
        .map((c) => ({
            nome: c.name,
            bandeira: `https://flagcdn.com/${c.iso2Code.toLowerCase()}.svg`,
            capital: c.capitalCity,
            regiao: c.region.value,
        }));
}
