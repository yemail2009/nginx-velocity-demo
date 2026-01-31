import React, { useState, useEffect } from 'react';
import axios from 'axios';

const ProductDetail = ({ product, onBack, onSeckillSuccess, apiBaseUrl }) => {
  const [quantity, setQuantity] = useState(1);
  const [seckillResult, setSeckillResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [countdown, setCountdown] = useState('');

  const isSeckillActive = () => {
    const now = Date.now();
    return now >= product.startTime && now <= product.endTime;
  };

  const updateCountdown = () => {
    const now = Date.now();
    const remaining = product.endTime - now;

    if (remaining <= 0) {
      setCountdown('Seckill Ended');
      return;
    }

    const hours = Math.floor(remaining / (1000 * 60 * 60));
    const minutes = Math.floor((remaining % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((remaining % (1000 * 60)) / 1000);

    setCountdown(
      `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`
    );
  };

  useEffect(() => {
    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);
    return () => clearInterval(interval);
  }, [product.endTime]);

  const handleSeckill = async () => {
    if (!isSeckillActive()) {
      setSeckillResult({ success: false, message: 'Seckill is not active' });
      return;
    }

    if (quantity > product.seckillStock) {
      setSeckillResult({ success: false, message: 'Quantity exceeds available stock' });
      return;
    }

    setLoading(true);
    setSeckillResult(null);

    try {
      const response = await axios.post(
        `${apiBaseUrl}/products/${product.id}/seckill`,
        {
          productId: product.id,
          quantity: quantity,
          userId: Math.floor(Math.random() * 1000) // Simulated user ID
        }
      );

      if (response.data.success) {
        setSeckillResult({ success: true, message: response.data.message });
        onSeckillSuccess(); // Notify parent to refresh product list
      } else {
        setSeckillResult({ success: false, message: response.data.message });
      }
    } catch (error) {
      setSeckillResult({ success: false, message: 'Network error: ' + error.message });
    } finally {
      setLoading(false);
    }
  };

  const handleQuantityChange = (e) => {
    const value = parseInt(e.target.value);
    if (value >= 1 && value <= product.seckillStock) {
      setQuantity(value);
    }
  };

  return (
    <div>
      <button className="btn btn-outline-primary mb-4" onClick={onBack}>
        ← Back to Product List
      </button>

      <div className="row">
        <div className="col-md-6">
          <img
            src={`https://via.placeholder.com/500x400/007bff/ffffff?text=${encodeURIComponent(product.name)}`}
            alt={product.name}
            className="img-fluid rounded"
          />
        </div>
        <div className="col-md-6">
          <h1>{product.name}</h1>
          <p className="text-muted">{product.description}</p>

          <div className="mt-4">
            <span className="original-price">Original: ¥{product.price}</span>
            <div className="seckill-price mt-2">Seckill: ¥{product.seckillPrice}</div>
          </div>

          <div className="stock-info mt-3">
            <span>Seckill Stock: <strong>{product.seckillStock}</strong></span>
            <span className="ms-4">Total Stock: {product.stock}</span>
          </div>

          <div className="mt-4">
            <div className="mb-3">
              <label htmlFor="quantity" className="form-label">Quantity:</label>
              <input
                type="number"
                id="quantity"
                className="form-control quantity-input"
                value={quantity}
                onChange={handleQuantityChange}
                min="1"
                max={product.seckillStock}
                disabled={!isSeckillActive() || product.seckillStock <= 0}
              />
            </div>

            <div className="mb-3">
              <button
                className="seckill-btn"
                onClick={handleSeckill}
                disabled={loading || !isSeckillActive() || product.seckillStock <= 0}
              >
                {loading ? (
                  <>
                    <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                    Processing...
                  </>
                ) : (
                  'Seckill Now!'
                )}
              </button>

              {seckillResult && (
                <span className={`ms-3 ${seckillResult.success ? 'text-success' : 'text-danger'}`}>
                  {seckillResult.success ? '✓' : '✗'} {seckillResult.message}
                </span>
              )}
            </div>

            <div className="mt-4">
              <div className="countdown">{countdown}</div>
              <div className="text-muted">Seckill ends in:</div>
            </div>
          </div>

          <div className="mt-5">
            <div className="card">
              <div className="card-body">
                <h5 className="card-title">API Details</h5>
                <ul className="list-unstyled">
                  <li>
                    <strong>Product ID:</strong> {product.id}
                  </li>
                  <li>
                    <strong>Start Time:</strong> {new Date(product.startTime).toLocaleString()}
                  </li>
                  <li>
                    <strong>End Time:</strong> {new Date(product.endTime).toLocaleString()}
                  </li>
                  <li>
                    <a href={`${apiBaseUrl}/products/view/${product.id}`} target="_blank" rel="noopener noreferrer">
                      View Velocity Template Version
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;