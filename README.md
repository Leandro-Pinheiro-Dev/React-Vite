# 📋 Gerenciador de Tarefas - React

## 📖 Sobre o Projeto

O **Gerenciador de Tarefas** é uma aplicação desenvolvida em **React** com o objetivo de auxiliar no gerenciamento de atividades do dia a dia. O sistema permite criar, visualizar, concluir e excluir tarefas de forma simples e intuitiva.

O projeto foi desenvolvido utilizando conceitos modernos do ecossistema React, incluindo **componentização**, **Hooks**, **React Router**, **Tailwind CSS**, **LocalStorage** e bibliotecas auxiliares para criação de interfaces modernas.

---

# 🚀 Funcionalidades

✅ Adicionar novas tarefas

✅ Adicionar descrição para cada tarefa

✅ Marcar tarefas como concluídas

✅ Remover tarefas

✅ Visualizar detalhes da tarefa em uma página específica

✅ Persistência de dados utilizando LocalStorage

✅ Interface responsiva e moderna

✅ Navegação entre páginas utilizando React Router

---

# 🛠️ Tecnologias Utilizadas

- React
- Vite
- JavaScript (ES6+)
- Tailwind CSS
- React Router DOM
- UUID
- Lucide React
- LocalStorage

---

# 📂 Estrutura do Projeto

```text
src/
│
├── components/
│   ├── AddTask.jsx
│   ├── Button.jsx
│   ├── Input.jsx
│   ├── Tasks.jsx
│   └── Title.jsx
│
├── Pages/
│   └── TaskPage.jsx
│
├── App.jsx
├── main.jsx
└── index.css
```

---

# 📚 Bibliotecas Utilizadas

## React

Biblioteca JavaScript utilizada para criação da interface do usuário baseada em componentes reutilizáveis.

Documentação:

https://react.dev

---

## React Router DOM

Responsável pela navegação entre páginas da aplicação.

Instalação:

```bash
npm install react-router-dom
```

Utilizado para:

- Navegação entre telas
- Controle de rotas
- Parâmetros na URL

---

## UUID

Responsável pela geração de identificadores únicos para cada tarefa.

Instalação:

```bash
npm install uuid
```

Exemplo:

```javascript
import { v4 } from "uuid";

const id = v4();
```

---

## Lucide React

Biblioteca de ícones moderna utilizada na interface.

Instalação:

```bash
npm install lucide-react
```

Ícones utilizados:

- CheckIcon
- TrashIcon
- ChevronRightIcon
- ChevronLeftIcon

Documentação:

https://lucide.dev

---

# ⚛️ Componentização

Uma das principais características do React é a divisão da aplicação em componentes reutilizáveis.

## AddTask.jsx

Responsável por:

- Capturar o título da tarefa
- Capturar a descrição
- Validar os campos
- Enviar os dados para o componente principal

---

## Tasks.jsx

Responsável por:

- Exibir todas as tarefas
- Marcar tarefas como concluídas
- Excluir tarefas
- Navegar para a tela de detalhes

---

## Button.jsx

Componente reutilizável para botões da aplicação.

Exemplo:

```jsx
<Button>Salvar</Button>
```

---

## Input.jsx

Componente reutilizável para campos de entrada.

Exemplo:

```jsx
<Input
  type="text"
  placeholder="Digite uma tarefa"
/>
```

---

## Title.jsx

Componente reutilizável para títulos padronizados.

Exemplo:

```jsx
<Title>Gerenciador de Tarefas</Title>
```

---

# 🎣 Hooks Utilizados

## useState

Hook responsável pelo gerenciamento de estado.

Importação:

```jsx
import { useState } from "react";
```

Exemplo:

```jsx
const [title, setTitle] = useState("");
```

Onde:

- `title` → valor armazenado
- `setTitle` → função que atualiza o valor

---

## useEffect

Hook utilizado para executar efeitos colaterais.

Importação:

```jsx
import { useEffect } from "react";
```

Exemplo:

```jsx
useEffect(() => {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}, [tasks]);
```

Função:

Sempre que a lista de tarefas for alterada, os dados serão atualizados automaticamente no LocalStorage.

---

# 💾 Persistência de Dados

O projeto utiliza o LocalStorage do navegador para armazenar as tarefas.

Salvar dados:

```javascript
localStorage.setItem(
  "tasks",
  JSON.stringify(tasks)
);
```

Recuperar dados:

```javascript
JSON.parse(
  localStorage.getItem("tasks")
);
```

Benefícios:

- Não necessita de servidor
- Não necessita de banco de dados
- Fácil implementação para estudos

---

# 🎨 Tailwind CSS

Framework CSS utilizado para estilização da interface.

Exemplo:

```jsx
className="
bg-purple-500
text-white
rounded-md
p-2
"
```

Vantagens:

- Desenvolvimento rápido
- Código limpo
- Responsividade facilitada
- Menor quantidade de CSS personalizado

Documentação:

https://tailwindcss.com

---

# 🌐 React Router

Responsável pela navegação da aplicação.

## Configuração das Rotas

```jsx
const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
  },
  {
    path: "/task",
    element: <TaskPage />,
  },
]);
```

---

## Navegação

```jsx
const navigate = useNavigate();

navigate("/task");
```

---

## Parâmetros na URL

Enviar:

```jsx
query.set("title", task.title);
query.set("description", task.description);
```

Receber:

```jsx
const title = searchParams.get("title");
const description = searchParams.get("description");
```

---

# 🔌 Possível Integração com API

Atualmente o sistema utiliza LocalStorage.

Como evolução futura, pode ser integrado a uma API REST.

Exemplo:

```jsx
fetch("https://api.meusistema.com/tasks")
```

---

# 🧪 Utilização do JSONPlaceholder

O projeto possui comentários demonstrando como consumir dados de uma API utilizando a plataforma JSONPlaceholder.

URL:

```text
https://jsonplaceholder.typicode.com/todos?_limit=10
```

O JSONPlaceholder é uma API pública utilizada para:

- Testes
- Estudos
- Simulação de banco de dados
- Aprendizado de requisições HTTP

Exemplo:

```jsx
const response = await fetch(
  "https://jsonplaceholder.typicode.com/todos?_limit=10"
);

const data = await response.json();

setTasks(data);
```

Documentação:

https://jsonplaceholder.typicode.com


---

# ⚙️ Instalação do Projeto

## Clonar o repositório

```bash
git clone URL_DO_REPOSITORIO
```

---

## Entrar na pasta

```bash
cd nome-do-projeto
```

---

## Instalar dependências

```bash
npm install
```

---

## Executar em desenvolvimento

```bash
npm run dev
```

---

## Gerar build de produção

```bash
npm run build
```

---

## Visualizar build localmente

```bash
npm run preview
```

---

# ☁️ Deploy na Vercel

## 1 - Criar conta

https://vercel.com

---

## 2 - Conectar ao GitHub

https://github.com

---

## 3 - Enviar projeto para o GitHub

```bash
git init

git add .

git commit -m "Primeira versão"

git branch -M main

git remote add origin URL_REPOSITORIO

git push -u origin main
```

---

## 4 - Importar projeto na Vercel

- New Project
- Import Git Repository
- Selecionar repositório

---

## 5 - Configuração automática

Framework:

```text
Vite
```

Build Command:

```text
npm run build
```

Output Directory:

```text
dist
```

---

## 6 - Deploy

Clique em:

```text
Deploy
```

---

# 📦 Processo de Build

Ao executar:

```bash
npm run build
```

O Vite:

1. Analisa todos os componentes
2. Minifica JavaScript
3. Minifica CSS
4. Remove código desnecessário
5. Gera a pasta de produção

```text
dist/
├── assets
├── index.html
└── vite.svg
```

Essa pasta é utilizada pela Vercel para publicação da aplicação.

---

# 👨‍💻 Autor

**Leandro Pinheiro dos Santos**

Tecnólogo em Sistemas Embarcados - Fatec Jundiaí

Desenvolvido para fins acadêmicos, aprendizado de React e construção de portfólio.

---

# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react/README.md) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh
