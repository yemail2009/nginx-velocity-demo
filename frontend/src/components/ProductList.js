import React from 'react';
import ProductCard from './ProductCard';

const ProductList = ({ products, onProductSelect, apiBaseUrl }) => {
  return (
    <div>
      <div className="row mb-4">
        <div className="col">
          <h2>Available Products for Seckill</h2>
          <p className="text-muted">Click on any product to view details and participate in seckill</p>
        </div>
      </div>

      <div className="row">
        {products.map(product => (
          <div className="col-md-4 mb-4" key={product.id}>
            <ProductCard
              product={product}
              onSelect={onProductSelect}
              apiBaseUrl={apiBaseUrl}
            />
          </div>
        ))}
      </div>

      <div className="row mt-5">
        <div className="col">
          <div className="card">
            <div className="card-body">
              <h5 className="card-title">API Endpoints</h5>
              <ul className="list-unstyled">
                <li>
                  <a href={`${apiBaseUrl}/products`} target="_blank" rel="noopener noreferrer">
                    GET {apiBaseUrl}/products
                  </a>
                  <span className="text-muted ms-2">- Get all products (JSON)</span>
                </li>
                <li>
                  <a href={`${apiBaseUrl}/products/1`} target="_blank" rel="noopener noreferrer">
                    GET {apiBaseUrl}/products/1
                  </a>
                  <span className="text-muted ms-2">- Get product by ID (JSON)</span>
                </li>
                <li className="text-muted">POST {apiBaseUrl}/products/&#123;id&#125;/seckill - Submit seckill request (JSON)</li>
                <li>
                  <a href="http://localhost:8080/api/products/list" target="_blank" rel="noopener noreferrer">
                    Velocity Template: Product List
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductList;