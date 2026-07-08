import express from 'express'
import cors from 'cors'
import cookieParser from 'cookie-parser';
import { authRoutes } from './routes/auth.routes';
import { paisRoutes } from './routes/pais.routes';

const app = express();

app.use(express.json());
app.use(cors({
    origin: "http://localhost:3000",
    credentials: true,
})); //especificando o dominio do next "localhost:3000"

app.use(cookieParser()); //o token JWT fica salvo no cookie

app.use('/auth', authRoutes);

//plugando a rota paises
app.use('/paises', paisRoutes);

//rota temporaria so para testar que o servidor ok
app.get('/', (req, res) => {
    res.json({ mensagem: "Passaporte de Viagens no ar!" });
});

export { app };

