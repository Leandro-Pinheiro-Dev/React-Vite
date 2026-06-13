import { useEffect, useState } from "react";
import AddTask from "./components/AddTask";
import Tasks from "./components/Tasks";
import { v4 } from "uuid";
import Title from "./components/Title";

function App() {
  // CARREGA AS TAREFAS SALVAS NO LOCALSTORAGE.
  // CASO NÃO EXISTA NENHUMA TAREFA SALVA, INICIA COM UM ARRAY VAZIO.
  const [tasks, setTasks] = useState(
    JSON.parse(localStorage.getItem("tasks")) || [],
  );

  // SALVA AUTOMATICAMENTE AS TAREFAS NO LOCALSTORAGE
  // SEMPRE QUE A LISTA FOR ALTERADA.
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  /*
   * FUTURA IMPLEMENTAÇÃO COM API
   *
   * CASO O PROJETO PASSE A UTILIZAR UM BACKEND,
   * AS TAREFAS PODERÃO SER CARREGADAS ATRAVÉS
   * DE UMA REQUISIÇÃO HTTP UTILIZANDO FETCH OU AXIOS.
   *
   * EXEMPLO:
   *
   * useEffect(() => {
   *   async function fetchTasks() {
   *     const response = await fetch("URL_DA_API");
   *     const data = await response.json();
   *     setTasks(data);
   *   }
   *
   *   fetchTasks();
   * }, []);
   *
   */
  /*
   * EXEMPLO DE CONSUMO DE API
   *
   * JSONPLACEHOLDER É UMA API PÚBLICA UTILIZADA
   * PARA TESTES E APRENDIZADO DE REQUISIÇÕES HTTP.
   *
   * URL UTILIZADA:
   * https://jsonplaceholder.typicode.com/todos?_limit=10
   *
   * O PARÂMETRO "_limit=10" RETORNA APENAS
   * 10 TAREFAS PARA SIMULAR DADOS REAIS.
   */

  // const fetchTasks = async () => {
  //   const response = await fetch(
  //     "https://jsonplaceholder.typicode.com/todos?_limit=10"
  //   );
  //
  //   const data = await response.json();
  //
  //   setTasks(data);
  // };
  //
  // fetchTasks();

  // MARCA OU DESMARCA UMA TAREFA COMO CONCLUÍDA.
  function onTaskClick(taskId) {
    const newTasks = tasks.map((task) => {
      if (task.id === taskId) {
        return {
          ...task,
          isCompleted: !task.isCompleted,
        };
      }

      return task;
    });

    setTasks(newTasks);
  }

  // REMOVE UMA TAREFA DA LISTA.
  function onDeleteTaskClick(taskId) {
    const newTasks = tasks.filter((task) => task.id !== taskId);

    setTasks(newTasks);
  }

  // CRIA UMA NOVA TAREFA E ADICIONA À LISTA.
  function onAddTaskSubmit(title, description) {
    const newTask = {
      id: v4(),
      title,
      description,
      isCompleted: false,
    };

    setTasks([...tasks, newTask]);
  }

  return (
    <div className="w-screen h-screen bg-purple-500 flex justify-center p-6">
      <div className="w-[500px] space-y-4">
        <Title>Gerenciador de Tarefas</Title>

        <AddTask onAddTaskSubmit={onAddTaskSubmit} />

        <Tasks
          tasks={tasks}
          onTaskClick={onTaskClick}
          onDeleteTaskClick={onDeleteTaskClick}
        />
      </div>
    </div>
  );
}

export default App;
