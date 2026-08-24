import mongoose from "mongoose";

export function connectDB(){
    mongoose.connect("colocarAquiOUrl/gestao_alunos")

    .then(()=> console.log("MongoDB conectado"))

    .catch(err => console.error(err))
}