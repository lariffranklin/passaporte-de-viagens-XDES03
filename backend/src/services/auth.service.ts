import { prisma } from "../prisma/client";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export class AuthService {

    async create(usuario: string, email: string, senha: string) {
        const existeUser = await prisma.user.findUnique({
            where: { email }
        });

        if (existeUser) {
            throw new Error(
                "Erro ao criar usuário"
            );
        }

        // bcrypt é assíncrono: sempre usar await
        const senhaHashed = await bcrypt.hash(senha, 10);

        const dados = {
            usuario,
            email,
            senha: senhaHashed
        };

        const user = await prisma.user.create({
            data: dados,
        });

        return {
            id: user.id,
            usuario: user.usuario,
            email: user.email
        };
    }

    async login(usuario: string, senha: string) {

        const user = await prisma.user.findUnique({
            where: { usuario }
        });

        if (!user) {
            throw new Error(
                "Usuário ou senha inválido"
            );
        }

        const senhaMatch = await bcrypt.compare(senha, user.senha);

        if (!senhaMatch) {
            throw new Error(
                "Usuário ou senha inválido"
            );
        }

        const token = jwt.sign(
            {
                id: user.id,
            },
            process.env.JWT_SECRET!,
            {
                expiresIn: "1d",
            }
        );

        // devolve o token porque o login foi sucesso. Senha conferiu
        return {
            token,
        };
    }

}
