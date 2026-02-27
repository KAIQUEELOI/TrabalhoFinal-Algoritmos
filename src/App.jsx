import { useState } from "react";
import { Tarefa } from "./domain/Tarefa";
import ListaDeTarefas from "./components/ListaDeTarefas";

import { Button, TextField } from "@mui/material";

function App() {

  const [tarefas, setTarefas] = useState([]);
  const [titulo, setTitulo] = useState("");

  //adicionar a tarefa
  function adicionarTarefa() {
    if (!titulo) return;

    const novaTarefa = new Tarefa(Date.now(), titulo);
    setTarefas([...tarefas, novaTarefa]);
    setTitulo("");
  }
  
  //remove a tarefa adicionada recebendo seu id ou seja seu "numero"
  function removerTarefa(id) {
    setTarefas(tarefas.filter(tarefa => tarefa.id !== id));
  }

  return (
  <main className="min-h-screen bg-blue-100 flex items-center justify-center p-4">
    <div className="w-full max-w-md bg-white border border-gray-300 rounded-lg shadow-md p-6">
      
      <h1 className="text-2xl font-bold text-center mb-4">
        Lista de Tarefas
      </h1>

      <div className="flex gap-2 mb-4">
        <TextField
          fullWidth
          label="Nova tarefa"
          value={titulo}
          onChange={(e) => setTitulo(e.target.value)}
        />

        <Button
          //mui aplicado nesse nutton para estilizar o button
          variant="contained"
          onClick={adicionarTarefa}
        >
          Adicionar
        </Button>
      </div>

      <ListaDeTarefas
        tarefas={tarefas}
        aoRemover={removerTarefa}
      />
    </div>
  </main>
);

}

export default App;
