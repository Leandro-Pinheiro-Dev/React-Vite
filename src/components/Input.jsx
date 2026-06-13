function Input(props) {
  // COMPONENTE DE CAMPO DE ENTRADA REUTILIZÁVEL
  return (
    <input
      className="border border-slate-300 outline-slate-400 px-4 py-2 rounded-md"
      {...props}
    />
  );
}

export default Input;
