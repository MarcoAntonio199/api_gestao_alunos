
import { Router } from "express";

import { criarAluno,listarAlunos,buscarAluno } from "../controllers/alunosControllers.js";

import Alunos from "../models/Alunos.js";

const alunosRoutes = Router();

alunosRoutes.post("/", criarAluno);

alunosRoutes.get("/", listarAlunos)

alunosRoutes.get("/:id", buscarAluno)

export default alunosRoutes