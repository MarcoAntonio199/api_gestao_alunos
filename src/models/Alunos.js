import mongoose from "mongoose";

const alunosSchema = new mongoose.Schema({
    nome:{
        type: String,
        required: true
    },

    idade:{
        type: Number,
        required: true
    },

    email:{
        type: String,
        required: true
    },

    curso:{
        type: String,
        required: true
    },

    turma:{
        type: String,
        required: true
    },

    ativo: {
      type: Boolean,
      default: true
    },
    dataRegistro: {
      type: Date,
      default: Date.now
    }
  
},
{
    versionKey: false
}


)

export default mongoose.model("Aluno", alunosSchema);