import { Button } from "@mui/material";


export default function ListaDeTarefas({ tarefas, aoRemover }) {
  //verifica se tem alguma tarefa digitada
  if (tarefas.length === 0) {
    return (
      <p className="text-center text-gray-500">
        Nenhuma tarefa adicionada
      </p>
    );
  }

  return (
    <ul className="space-y-2">
      {tarefas.map(tarefa => (
        <li
          key={tarefa.id}
          className="flex items-center justify-between
                     border border-gray-200
                     rounded-md p-3
                     hover:bg-gray-50 transition"
        >
          <span className="text-gray-800">
            {tarefa.titulo}
          </span>

          <Button

          //apliquei mui para "animar" o remover
            color="error"
            size="small"
            onClick={() => aoRemover(tarefa.id)}
          >
            Remover
          </Button>
        </li>
      ))}
    </ul>
  );
}
