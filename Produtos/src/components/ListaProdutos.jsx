import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

function ListaProdutos() {
  const [produtos, setProdutos] = useState([]);

  useEffect(() => {
    fetch('https://fakestoreapi.com/products')
      .then((res) => res.json())
      .then((data) => setProdutos(data));
  }, []);

  const roupas = produtos.filter((produto) =>
    produto.category === "men's clothing" || produto.category === "women's clothing"
  );

  return (
    <div className="page-container">
      <header className="page-header">
        <span className="eyebrow">Coleção de moda</span>
        <h1>Roupas em Destaque 👗👔</h1>
        <p className="page-copy">Peças selecionadas especialmente para você, com estilo e conforto.</p>
      </header>

      <div className="product-grid">
        {roupas.map((produto) => (
          <article key={produto.id} className="product-card">
            <img
              className="product-image"
              src={produto.image}
              alt={produto.title}
            />
            <div className="product-body">
              <span className="product-category">{produto.category}</span>
              <h2 className="product-title">{produto.title}</h2>
              <p className="product-price">R$ {produto.price.toFixed(2)}</p>
              <Link className="product-button" to={`/produtos/${produto.id}`}>
                Ver Detalhes
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

export default ListaProdutos;
