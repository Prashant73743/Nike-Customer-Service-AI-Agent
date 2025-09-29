import React, { useEffect, useState } from 'react';
import { analyzeOrderImage } from '../services/ImageAnalyzer';
import './OrderStatusChecker.css';

const OrderStatusChecker = ({ orderStatus }) => {
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const analyzeImage = async () => {
      if (orderStatus && orderStatus.imageUrl) {
        setLoading(true);
        try {
          const result = await analyzeOrderImage(orderStatus.imageUrl);
          setAnalysis(result);
        } catch (error) {
          console.error('Error analyzing image:', error);
          setAnalysis({
            hasDefects: false,
            recommendation: 'Escalate to Human',
            details: 'Error analyzing the image.',
            imagePath: process.env.PUBLIC_URL + '/order-images/default.jpg'
          });
        } finally {
          setLoading(false);
        }
      }
    };

    analyzeImage();
  }, [orderStatus]);

  if (!orderStatus) {
    return null;
  }

  const getStatusClass = () => {
    if (!analysis) return '';
    if (analysis.recommendation === 'Return/Replace') return 'status-return';
    if (analysis.recommendation === 'Refund') return 'status-refund';
    return 'status-escalate';
  };

  return (
    <div className="order-status-checker">
      <div className="order-info">
        <h3>Order #{orderStatus.orderNumber}</h3>
        {loading ? (
          <p>Analyzing order status...</p>
        ) : (
          <>
            <div className={`status-badge ${getStatusClass()}`}>
              {analysis?.recommendation || 'Processing'}
            </div>
            <p className="status-details">{analysis?.details}</p>
          </>
        )}
      </div>
      <div className="order-image">
        <img 
          src={orderStatus.imageUrl} 
          alt={`Order ${orderStatus.orderNumber}`}
          onError={(e) => {
            e.target.src = process.env.PUBLIC_URL + '/order-images/default.jpg';
          }}
        />
        {analysis?.hasDefects && (
          <div className="defect-overlay">
            <span>Defects Detected</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default OrderStatusChecker;
