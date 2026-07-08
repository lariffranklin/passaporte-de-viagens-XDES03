//extração dos dados durante a criacao
import { Request, Response } from "express";
import { PaisService } from "../services/pais.service";
import { AuthPayload } from "../tipos/auth-payload";

const paisService = new PaisService(); 

export class PaisController{

    async create(req: Request, res: Response)
    {
        const user = 
            res.locals.user as AuthPayload;
        
        const dados = req.body;
        await paisService.create(dados,user.id);
        res.status(200).send();
    }

    async delete(req: Request, res: Response)
    {
        const user = 
            res.locals.user as AuthPayload; 

        const id = Number(req.params.id);
        await paisService.delete(id,user.id);
        res.status(200).send();
    }

    async update(req:Request, res:Response)
    {
        const user = 
            res.locals.user as AuthPayload;

        const id = Number(req.params.id);
        const dados = req.body;
        await paisService.update(id,user.id,dados);
        res.status(200).send();
    }

    async findAll(req:Request, res: Response)
    {
        const user = 
            res.locals.user as AuthPayload;

        const paises = await paisService.findAll(user.id);
        res.status(200).json(paises);
    }

    async findById(req: Request, res:Response)
    {
        const user = 
            res.locals.user as AuthPayload;

        const id = Number(req.params.id);
        const pais = await paisService.findById(id,user.id);
        res.status(200).json(pais);
    }
}
