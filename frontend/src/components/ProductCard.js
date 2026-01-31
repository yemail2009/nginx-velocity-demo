import React from 'react';

const ProductCard = ({ product, onSelect, apiBaseUrl }) => {
  const isSeckillActive = () => {
    const now = Date.now();
    return now >= product.startTime && now <= product.endTime;
  };

  return (
    <div className="product-card h-100">
      <div className="d-flex justify-content-between align-items-start mb-3">
        <div className="seckill-badge">SECKILL</div>
        <span className={`badge ${isSeckillActive() ? 'bg-success' : 'bg-secondary'}`}>
          {isSeckillActive() ? 'Active' : 'Inactive'}
        </span>
      </div>

      <h3>{product.name}</h3>
      <p className="text-muted">{product.description}</p>

      <div className="price-section mb-3">
        <span className="original-price">¥{product.price}</span>
        <div className="seckill-price">¥{product.seckillPrice}</div>
      </div>

      <div className="stock-info mb-3">
        <span>Seckill Stock: <strong>{product.seckillStock}</strong></span>
        <span className="ms-3">Total Stock: {product.stock}</span>
      </div>

      <div className="mt-4">
        <button
          className="btn btn-primary me-2"
          onClick={() => onSelect(product)}
        >
          View Details & Seckill
        </button>
        <a
          href={`${apiBaseUrl}/products/${product.id}`}
          className="btn btn-outline-secondary"
          target="_blank"
          rel="noopener noreferrer"
        >
          View JSON
        </a>
      </div>
    </div>
  );
};

export default ProductCard;