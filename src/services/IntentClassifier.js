// services/IntentClassifier.js

const intents = [
    {
      name: 'greeting',
      patterns: ['hi', 'hello', 'hey', 'greetings']
    },
    {
      name: 'product_recommendation',
      patterns: ['shoes', 'running', 'walking', 'trail', 'gym', 'buy', 'recommend']
    },
    {
      name: 'order_status',
      patterns: ['order', 'status', 'tracking', 'where is', 'when will', 'damaged', 'check order']
    },
    {
      name: 'return_refund',
      patterns: ['return', 'refund', 'replace', 'money back', 'damaged', 'defect', 'broken']
    }
  ];
  
  export const classifyIntent = async (message) => {
    const lowerMessage = message.toLowerCase();
    
    // Scores for each intent
    const scores = intents.map(intent => {
      let score = 0;
      intent.patterns.forEach(pattern => {
        if (lowerMessage.includes(pattern)) {
          score += 1;
        }
      });
      return { name: intent.name, score };
    });
    
    // Sort by score
    scores.sort((a, b) => b.score - a.score);
    
    // Return the highest scoring intent
    return scores[0].score > 0 ? scores[0].name : 'unknown';
  };
  
  export const getIntentRanking = async (message) => {
    const lowerMessage = message.toLowerCase();
    
    // Scores for each intent
    const scores = intents.map(intent => {
      let score = 0;
      intent.patterns.forEach(pattern => {
        if (lowerMessage.includes(pattern)) {
          score += 1;
        }
      });
      return { name: intent.name, score };
    });
    
    // Sort by score
    return scores.sort((a, b) => b.score - a.score);
  };
