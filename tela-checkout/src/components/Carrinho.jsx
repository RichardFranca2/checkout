import styles from "./Carrinho.module.css";

function Carrinho({ itens }) {
  // 1. Primeiro calculamos o valor bruto dos itens
  const valorTotal = itens.reduce((acc, item) => {
    return acc + (item.preco * item.quantidade);
  }, 0);

  // 2. AGORA calculamos a taxa e o valor final (antes do return)
  const taxaServico = valorTotal * 0.1;
  const valorFinal = valorTotal + taxaServico;

  return (
    <div className={styles.carrinho}>
      <div className={styles.cabecalho}>
        <h2>🧾 Resumo da Compra</h2>
      </div>

      <div className={styles.lista}>
        {itens.map((item) => {
          const subtotal = item.preco * item.quantidade;
          return (
            <div key={item.id} className={styles.itemLista}>
              <img className={styles.fotoProduto} src={item.imagem}></img>
              <div className={styles.detalhes}>
                <div>{item.nome}</div>
                <span>Quantidade: {item.quantidade}</span>
                <span>R$ {subtotal.toFixed(2)}</span>
              </div>
            </div>
          );
        })}
      </div>

      <hr className={styles.linhaDivisoria} />

      <div className={styles.totalDiv}>
        <span>Total a Pagar:</span>
        <span className={styles.valorTotal}>R$ {valorFinal.toFixed(2)}</span>
      </div>
    </div>
  );
}
         
export default Carrinho;