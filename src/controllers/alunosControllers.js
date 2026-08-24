import Aluno from "../models/Alunos.js";

export async function criarAluno(req,res) {
    
    const aluno = await Aluno.create(req.body);
    res.status(201).json(aluno) 

}

export async function listarAlunos(req,res){
    const aluno = await Aluno.find();
    res.json(aluno);
}

export async function buscarAluno(req,res){
    const aluno = await Aluno.findById(req.params.id);
    res.json(aluno)
}

