import { CheckIcon, ChevronRightIcon, TrashIcon } from "lucide-react";
import { useNavigate } from "react-router-dom";
import Button from "./Button";

function Tasks({ tasks, onTaskClick, onDeleteTaskClick }) {
  const navigate = useNavigate();

  function onSeeDetailsClick(task) {
    // CRIAR OS PARÂMETROS DA URL PARA ENVIO DOS DADOS
    const query = new URLSearchParams();

    // ADICIONAR OS DADOS DA TAREFA NOS PARÂMETROS
    query.set("title", task.title);
    query.set("description", task.description);

    // REDIRECIONAR PARA A PÁGINA DE DETALHES
    navigate(`/task?${query.toString()}`);
  }

  return (
    <ul className="space-y-4 p-6 bg-purple-200 rounded-md shadow">
      {/* LISTAR TODAS AS TAREFAS CADASTRADAS */}
      {tasks.map((task) => (
        <li key={task.id} className="flex gap-2">
          {/* ALTERAR O STATUS DA TAREFA */}
          <button
            onClick={() => onTaskClick(task.id)}
            className={`bg-slate-400 text-left w-full flex items-center gap-2 text-white p-2 rounded-md ${
              task.isCompleted ? "line-through" : ""
            }`}
          >
            <span className="w-5">
              {task.isCompleted ? <CheckIcon size={18} /> : null}
            </span>

            {task.title}
          </button>
          {/* VISUALIZAR OS DETALHES DA TAREFA */}
          <Button onClick={() => onSeeDetailsClick(task)}>
            <ChevronRightIcon />
          </Button>

          {/* REMOVER A TAREFA DA LISTA */}
          <Button onClick={() => onDeleteTaskClick(task.id)}>
            <TrashIcon />
          </Button>
        </li>
      ))}
    </ul>
  );
}

export default Tasks;
