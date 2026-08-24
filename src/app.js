import express from "express";

import alunosRoutes from "./routes/alunosRoutes.js"

const app = express();

app.use(express.json());

app.use("/alunos", alunosRoutes);

export default app;