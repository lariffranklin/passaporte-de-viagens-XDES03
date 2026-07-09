export interface LoginDTO {
    email: string;
    senha: string;
}

export interface CreateDTO {
    usuario: string;
    email: string;
    senha: string;
}

export interface LoginResponse {
    success: boolean;
}
