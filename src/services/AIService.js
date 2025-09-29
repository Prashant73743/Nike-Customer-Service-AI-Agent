// services/AIService.js
import { classifyIntent } from './IntentClassifier';

// This would be an actual API call to OpenAI in a real implementation
export const processUserMessage = async (message) => {
  try {
    // First, classify the intent of the user message
    const intent = await classifyIntent(message);
    
    // Simple response generation based on intent
    switch (intent) {
      case 'greeting':
        return "Hi there! I'm Nike's AI assistant. How can I help you with your Nike shopping experience today?";
      
      case 'product_recommendation':
        const isWomenQuery = message.toLowerCase().includes('women') || 
                           message.toLowerCase().includes('female');
        return `I've found some Nike ${isWomenQuery ? "women's" : ""} shoes that might interest you. Take a look at these options displayed on the right.`;
      
      case 'order_status':
        const orderMatch = message.match(/order\s+number\s+(\d{4})/i);
        if (orderMatch) {
          const orderNumber = orderMatch[1];
          switch(orderNumber) {
            case '4620':
              return "I've analyzed your order #4620 and noticed some minor damage to the shoe box and product. I recommend returning or replacing this item. You can see the detailed analysis on the right.";
            case '7620':
              return "I've detected significant damage in your order #7620. Based on the analysis, I recommend requesting a full refund. You can see the detailed assessment on the right.";
            default:
              return `I've checked order #${orderNumber}. Please see the detailed status and analysis on the right side of the screen.`;
          }
        }
        return "To check your order status, please provide your order number (e.g., 'Check order number 1234')";
      
      case 'return_refund':
        return "I understand you're looking for information about returns or refunds. Based on my analysis of your order, please see my recommendation on the right.";
      
      default:
        return "I'm here to help with Nike product recommendations and order assistance. How can I help you today?";
    }
  } catch (error) {
    console.error('Error in processUserMessage:', error);
    return "I'm sorry, I encountered an error processing your request. Please try again.";
  }
};

// This would call the OpenAI API with gpt-4o-mini in a real implementation
export const callGPT4oMini = async (prompt, options = {}) => {
  // Simulate API call with a timeout
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  // Mock response for demo purposes
  return {
    choices: [
      {
        message: {
          content: "This is a simulated response from GPT-4o-mini. In a real implementation, this would come from the OpenAI API."
        }
      }
    ]
  };
};

// Example function to show how you would integrate with the real API
export const realProcessMessage = async (message) => {
  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${process.env.REACT_APP_OPENAI_API_KEY}`
    },
    body: JSON.stringify({
      model: 'gpt-4o-mini',
      messages: [
        {
          role: 'system',
          content: 'You are a helpful Nike customer service agent. Provide concise, helpful responses to customer inquiries about Nike products and orders.'
        },
        {
          role: 'user',
          content: message
        }
      ],
      max_tokens: 150
    })
  });

  const data = await response.json();
  return data.choices[0].message.content;
};
