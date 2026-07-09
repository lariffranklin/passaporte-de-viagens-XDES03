export interface Pais {
    id: number;
    nome: string;
    bandeira: string;
    capital: string;
    regiao: string;
    anotacao: string;
}

export interface CreatePaisDTO {
    nome: string;
    bandeira: string;
    capital: string;
    regiao: string;
    anotacao: string;
}

export interface UpdatePaisDTO {
    nome: string;
    bandeira: string;
    capital: string;
    regiao: string;
    anotacao: string;
}
