import express from 'express'
import cors from 'cors'
import cookieParser from 'cookie-parser'; 

const app = express (); 

app.use(express.json()); 
app.use(cors ({
    origin: "http://localhost:3000", 
    credentials: true, 
})); //especificando o dominmio do next "localhost:3000"

app.use(cookieParser()); //o token JWT ficará salvo no cookie

//rota temporaria só para testar que o servidor está vivo
app.get('/', (req,res) => {
    res.json({ mensagem: "Passaporte de Viagens no ar!"}); 
}); 

export {app}; 