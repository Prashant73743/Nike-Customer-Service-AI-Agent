// services/EmbeddingService.js

export const getEmbedding = async (text) => {
    try {
        const response = await fetch('https://api.openai.com/v1/embeddings', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${process.env.REACT_APP_OPENAI_API_KEY}`
            },
            body: JSON.stringify({
                model: 'text-embedding-3-small',
                input: text
            })
        });

        const data = await response.json();
        
        if (!response.ok) {
            throw new Error(data.error?.message || 'Failed to get embedding');
        }

        return data.data[0].embedding;
    } catch (error) {
        console.error('Error getting embedding:', error);
        // Fallback to mock embedding for development/testing
        return new Array(1536).fill(0).map(() => Math.random() - 0.5);
    }
};

// Calculate cosine similarity between two vectors
const cosineSimilarity = (vecA, vecB) => {
  let dotProduct = 0;
  let normA = 0;
  let normB = 0;
  
  for (let i = 0; i < vecA.length; i++) {
    dotProduct += vecA[i] * vecB[i];
    normA += vecA[i] * vecA[i];
    normB += vecB[i] * vecB[i];
  }
  
  return dotProduct / (Math.sqrt(normA) * Math.sqrt(normB));
};

// Get product recommendations based on user query
export const getProductRecommendations = async (queryText, products) => {
  try {
    const queryEmbedding = await getEmbedding(queryText);
    
    // First, filter products by gender and specific categories
    const isWomenQuery = queryText.toLowerCase().includes('women') || 
                        queryText.toLowerCase().includes('female');
    const isGymQuery = queryText.toLowerCase().includes('gym') || 
                      queryText.toLowerCase().includes('exercise') ||
                      queryText.toLowerCase().includes('training');
    const isTrailQuery = queryText.toLowerCase().includes('trail');
    const isWalkingQuery = queryText.toLowerCase().includes('walk') ||
                          queryText.toLowerCase().includes('walking');
    const isRunningQuery = queryText.toLowerCase().includes('run') ||
                          queryText.toLowerCase().includes('running') ||
                          queryText.toLowerCase().includes('jogging');

    // Determine specific category based on query
    let targetCategory;
    if (isTrailQuery) {
      targetCategory = 'Trail Running';
    } else if (isGymQuery) {
      targetCategory = 'Training';
    } else if (isWalkingQuery) {
      targetCategory = 'Walking';
    } else if (isRunningQuery) {
      targetCategory = 'Running';
    }

    const filteredProducts = products.filter(product => {
      // Filter for women's products when specifically requested
      const genderMatch = isWomenQuery ? 
        product.gender === "Women" : 
        true;

      // Strict category matching
      const categoryMatch = product.category === targetCategory;

      return genderMatch && categoryMatch;
    });

    // If no products found with strict matching, add secondary categories
    let finalProducts = filteredProducts;
    if (finalProducts.length < 2) {
      const secondaryProducts = products.filter(product => {
        const genderMatch = isWomenQuery ? 
          product.gender === "Women" : 
          true;

        let categoryMatch = false;
        if (isGymQuery) {
          categoryMatch = ['Training', 'Running'].includes(product.category);
        } else if (isWalkingQuery) {
          categoryMatch = ['Walking', 'Running'].includes(product.category);
        } else if (isRunningQuery) {
          categoryMatch = ['Running', 'Trail Running'].includes(product.category);
        }

        return genderMatch && categoryMatch;
      });

      finalProducts = [...new Set([...filteredProducts, ...secondaryProducts])];
    }

    // Calculate similarities
    const productSimilarities = await Promise.all(
      finalProducts.map(async (product) => {
        const productText = `${product.gender}'s ${product.name} ${product.category} ${product.description}`;
        const productEmbedding = await getEmbedding(productText);
        let similarity = cosineSimilarity(queryEmbedding, productEmbedding);
        
        // Boost similarity scores for exact category matches
        if (product.category === targetCategory) {
          similarity *= 1.5;
        }
        
        return {
          ...product,
          similarity
        };
      })
    );
    
    // Sort by similarity score and return top 4
    const sortedProducts = productSimilarities
      .sort((a, b) => b.similarity - a.similarity)
      .slice(0, 4);

    if (sortedProducts.length === 0) {
      console.log('No matching products found for query:', queryText);
    }

    return sortedProducts;
  } catch (error) {
    console.error('Error getting product recommendations:', error);
    return [];
  }
};

// This function would connect to the OpenAI API in a real implementation
export const callTextEmbeddingModel = async (text) => {
  // In a real implementation, this would be an API call to OpenAI
  console.log('Calling text-embedding-3-small for text:', text);
  
  // Example of how you would call the API in a real implementation
  /*
  const response = await fetch('https://api.openai.com/v1/embeddings', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${process.env.REACT_APP_OPENAI_API_KEY}`
    },
    body: JSON.stringify({
      model: 'text-embedding-3-small',
      input: text
    })
  });
  const data = await response.json();
  return data.data[0].embedding;
  */
  
  // For this simulation, return mock data
  return {
    embedding: new Array(1536).fill(0).map(() => Math.random() - 0.5)
  };
};
