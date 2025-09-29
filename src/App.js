import React, { useState, useCallback } from 'react';
import './App.css';
import ChatInterface from './components/ChatInterface';
import ProductDisplay from './components/ProductDisplay';
import OrderStatusChecker from './components/OrderStatusChecker';
import { processUserMessage } from './services/AIService';
import { getProductRecommendations } from './services/EmbeddingService';
import productData from './data/products';
import orderImages from './data/orderImages';

function App() {
  const [messages, setMessages] = useState([
    {
      text: "Hello! I'm Nike's Customer Service AI. How can I help you today?",
      sender: 'bot'
    }
  ]);
  const [loading, setLoading] = useState(false);
  const [recommendedProducts, setRecommendedProducts] = useState([]);
  const [orderStatus, setOrderStatus] = useState(null);

  const checkOrderNumber = useCallback((messageText) => {
    const orderNumberMatch = messageText.match(/order\s+number\s+(\d{4})/i);
    if (orderNumberMatch) {
      const orderNumber = orderNumberMatch[1];
      const orderImage = orderImages.find(img => img.orderNumber === orderNumber);

      if (orderImage) {
        setOrderStatus({
          orderNumber,
          imageUrl: orderImage.imageUrl,
          status: orderImage.status
        });
      }
    }
  }, []);

  const checkProductRecommendation = useCallback(async (messageText) => {
    const shouldRecommend = [
      'shoes', 'running', 'walking', 'trail', 'gym'
    ].some(keyword => messageText.toLowerCase().includes(keyword));

    if (shouldRecommend) {
      const recommendations = await getProductRecommendations(messageText, productData);
      setRecommendedProducts(recommendations);
    } else {
      setRecommendedProducts([]);
    }
  }, []);

  const handleUserMessage = async (messageText) => {
    setMessages(prevMessages => [...prevMessages, { text: messageText, sender: 'user' }]);
    setLoading(true);

    try {
      const response = await processUserMessage(messageText);

      // Process order numbers and product recommendations in parallel
      await Promise.all([
        checkOrderNumber(messageText),
        checkProductRecommendation(messageText)
      ]);

      setTimeout(() => {
        setMessages(prevMessages => [...prevMessages, { text: response, sender: 'bot' }]);
        setLoading(false);
      }, 1000);

    } catch (error) {
      console.error('Error processing message:', error);
      setTimeout(() => {
        setMessages(prevMessages => [
          ...prevMessages,
          {
            text: "I'm sorry, I encountered an error processing your request. Please try again.",
            sender: 'bot'
          }
        ]);
        setLoading(false);
      }, 1000);
    }
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <img src="/nike-logo.svg" alt="Nike Logo" className="nike-logo" />
        <h1>Nike Customer Service</h1>
      </header>

      <main className="app-main">
        <div className="chat-container">
          <ChatInterface
            messages={messages}
            onSendMessage={handleUserMessage}
            isLoading={loading}
          />
        </div>

        <div className="content-container">
          {recommendedProducts.length > 0 && (
            <div className="recommendations">
              <h2>Recommended Products</h2>
              <ProductDisplay products={recommendedProducts} />
            </div>
          )}

          {orderStatus && (
            <div className="order-status">
              <h2>Order Status</h2>
              <OrderStatusChecker orderStatus={orderStatus} />
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

export default App;
