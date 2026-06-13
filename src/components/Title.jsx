function Title(props) {
  // COMPONENTE RESPONSÁVEL POR EXIBIR TÍTULOS PADRONIZADOS
  return (
    <h1 className="text-3xl text-green-100 font-bold text-center">
      {props.children}
    </h1>
  );
}
export default Title;
