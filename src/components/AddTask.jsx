import Input from "./Input";
import { useState } from "react";

function AddTask({ onAddTaskSubmit }) {
  // ARMAZENAR O TÍTULO DA TAREFA
  const [title, setTitle] = useState("");

  // ARMAZENAR A DESCRIÇÃO DA TAREFA
  const [description, setDescription] = useState("");

  return (
    <div className="space-y-4 p-6 bg-purple-100 rounded-md shadow flex flex-col">
      {/* CAMPO PARA DIGITAR O TÍTULO */}
      <Input
        type="text"
        placeholder="Digite o título da tarefa"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
      />
      {/* CAMPO PARA DIGITAR A DESCRIÇÃO */}
      <Input
        type="text"
        placeholder="Digite a descrição da tarefa"
        value={description}
        onChange={(event) => setDescription(event.target.value)}
      />

      <button
        onClick={() => {
          // VALIDAR OS CAMPOS
          if (!title || !description) {
            return alert("Preencha o título e a descrição da tarefa.");
          }

          // ENVIAR A NOVA TAREFA PARA O COMPONENTE PAI
          onAddTaskSubmit(title.trim(), description.trim());

          // LIMPAR OS CAMPOS APÓS O CADASTRO
          setTitle("");
          setDescription("");
        }}
        className="bg-purple-500 text-white px-4 py-2 rounded-md font-medium"
      >
        Adicionar
      </button>
    </div>
  );
}

export default AddTask;
