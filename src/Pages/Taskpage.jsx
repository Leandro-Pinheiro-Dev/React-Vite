import { ChevronLeftIcon } from "lucide-react";
import { useNavigate, useSearchParams } from "react-router-dom";
import Title from "../components/Title";

function TaskPage() {
  const navigate = useNavigate();

  // RECUPERAR OS PARÂMETROS RECEBIDOS PELA URL
  const [searchParams] = useSearchParams();

  // OBTER OS DADOS DA TAREFA SELECIONADA
  const title = searchParams.get("title");
  const description = searchParams.get("description");

  return (
    <div className="h-screen w-screen bg-purple-700 p-6">
      <div className="w-[500px] mx-auto space-y-4">
        {/* RETORNAR PARA A PÁGINA ANTERIOR */}
        <button onClick={() => navigate(-1)}>
          <ChevronLeftIcon />
        </button>

        <Title>Detalhes da tarefa</Title>

        {/* EXIBIR AS INFORMAÇÕES DA TAREFA */}
        <div className="bg-purple-500 p-4 rounded-md">
          <h2>{title}</h2>
          <p>{description}</p>
        </div>
      </div>
    </div>
  );
}

export default TaskPage;
