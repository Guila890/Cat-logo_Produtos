import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';

function DetalhesProduto() {
  const { id } = useParams();
  const [produto, setProduto] = useState(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(false);

  useEffect(() => {
    fetch(`https://fakestoreapi.com/products/${id}`)
      .then((resposta) => {
        if (!resposta.ok) throw new Error('Produto não encontrado');
        return resposta.json();
      })
      .then((dados) => {
        if (!dados) throw new Error('Produto inexistente');
        setProduto(dados);
        setCarregando(false);
      })
      .catch(() => {
        setErro(true);
        setCarregando(false);
      });
  }, [id]);

  if (carregando) {
    return <h2 className="loading-state">Buscando detalhes do produto... 📦</h2>;
  }

  if (erro || !produto) {
    return (
      <div className="empty-state">
        <h2>Produto não encontrado! 🚫</h2>
        <Link className="button button-secondary" to="/">
          Voltar para a loja
        </Link>
      </div>
    );
  }

  return (
    <div className="page-container">
      <header className="page-header">
        <span className="eyebrow">Detalhes do Produto</span>
        <h1>{produto.title}</h1>
      </header>

      <div className="detail-container">
        <img
          className="detail-image"
          src={produto.image}
          alt={produto.title}
        />

        <div className="detail-info">
          <span className="product-category">{produto.category}</span>
          <p className="detail-price">R$ {produto.price.toFixed(2)}</p>
          <p className="detail-copy">{produto.description}</p>

          <div className="detail-meta">
            <strong>Avaliação:</strong>
            <span>{produto.rating?.rate ?? '—'} / 5</span>
            <span>({produto.rating?.count ?? 0} avaliações)</span>
          </div>

          <Link className="button" to="/">
            ⬅ Voltar para a Loja
          </Link>
        </div>
      </div>
    </div>
  );
}

export default DetalhesProduto;




