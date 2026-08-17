import express from "express";
import usersRoutes from "./src/routes/userRotas.js";

const app = express();
const PORT = 3000;

app.use(express.json());

app.use(usersRoutes);


app.use((req, res) => {
  res.status(404).json({
    data: null,
    error: "Rota não encontrada."
  });
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});