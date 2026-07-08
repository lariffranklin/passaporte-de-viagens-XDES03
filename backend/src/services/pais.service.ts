//arquivo que persiste os dados 
import { prisma } from "../prisma/client";

export class PaisService {
    async create (dados: {nome: string; bandeira: string; capital: string; regiao: string; anotacao: string;}, userId: number)
    {
        await prisma.pais.create({
            data:{
                ...dados,
                userId,
            },
        });
    }

    async delete(id: number, userId: number)
    {
    await prisma.pais.delete({
        where: {
            id,
            userId
        },
    });
    }

    async findAll(userId: number)
    {
        return await prisma.pais.findMany({
            where: {
                userId
            }
        });
    }
    async findById(id: number, userId: number)
    {
        return await prisma.pais.findUnique({
            where:{
                id, 
                userId
            }
        });
    }

    async update(id:number, userId:number, dados:{nome: string; bandeira: string; capital: string; regiao: string; anotacao: string;})
    {
        await prisma.pais.update({
            where:{
                id,
                userId,
            },
            data:dados,
        });
    }
}

