import React, { useState, useEffect } from 'react';
import axios from 'axios';
import ProductList from './components/ProductList';
import ProductDetail from './components/ProductDetail';
import './App.css';

const API_BASE_URL = 'http://localhost:8080/api';

function App() {
  const [products, setProducts] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API_BASE_URL}/products`);
      if (response.data.success) {
        setProducts(response.data.data);
      } else {
        setError('Failed to fetch products');
      }
    } catch (err) {
      setError('Network error: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleProductSelect = (product) => {
    setSelectedProduct(product);
  };

  const handleBackToList = () => {
    setSelectedProduct(null);
    fetchProducts(); // Refresh product list
  };

  const handleSeckillSuccess = () => {
    fetchProducts(); // Refresh product list after successful seckill
  };

  if (loading) {
    return (
      <div className="container text-center mt-5">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <p className="mt-3">Loading products...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mt-5">
        <div className="alert alert-danger" role="alert">
          Error: {error}
          <button className="btn btn-sm btn-outline-danger ms-3" onClick={fetchProducts}>
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="App">
      <header className="bg-dark text-white py-3 mb-4">
        <div className="container">
          <h1 className="display-6">Seckill Demo - React Frontend</h1>
          <p className="lead mb-0">A demonstration of seckill functionality with React and Spring Boot</p>
        </div>
      </header>

      <main className="container">
        {selectedProduct ? (
          <ProductDetail
            product={selectedProduct}
            onBack={handleBackToList}
            onSeckillSuccess={handleSeckillSuccess}
            apiBaseUrl={API_BASE_URL}
          />
        ) : (
          <ProductList
            products={products}
            onProductSelect={handleProductSelect}
            apiBaseUrl={API_BASE_URL}
          />
        )}
      </main>

      <footer className="bg-light py-4 mt-5">
        <div className="container text-center text-muted">
          <p>This is a demo application showing React frontend consuming Spring Boot REST API.</p>
          <p>Backend also provides Velocity template pages at <a href="http://localhost:8080/api/products/list">/api/products/list</a></p>
        </div>
      </footer>
    </div>
  );
}

export default App;