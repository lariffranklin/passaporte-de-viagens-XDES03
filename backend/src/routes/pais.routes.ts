import { PaisController } from "../controller/pais.controller";
import { Router } from "express";
import { authMiddleware } from "../middleware/auth.middleware";

const router = Router ();
const paisController = new PaisController ();

//antes de acessar qualquer rota /paises, o middleware é chamado e valida o token
router.use(authMiddleware);

router.post('/',paisController.create);
router.delete('/:id', paisController.delete);
router.get('/',paisController.findAll);
router.get('/:id',paisController.findById);
router.put('/:id',paisController.update);

export {router as paisRoutes};
