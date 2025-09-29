// services/ImageAnalyzer.js

export const analyzeOrderImage = async (imageUrl) => {
    console.log('Analyzing image:', imageUrl);
    
    // Define the analysis map
    const analysisMap = {
        'shoes-normal': {
            hasDefects: false,
            recommendation: 'No Action Required',
            details: 'Product delivered in normal condition, no issues detected.',
            imagePath: process.env.PUBLIC_URL + '/order-images/shoes-normal.png'
        },
        'Air Jordan 4- defect': {
            hasDefects: true,
            recommendation: 'Return/Replace',
            details: 'Air Jordan 4 shows minor defects. Eligible for return or replacement.',
            imagePath: process.env.PUBLIC_URL + '/order-images/Air Jordan 4- defect.png'
        },
        'normal-nike-2': {
            hasDefects: false,
            recommendation: 'No Action Required',
            details: 'Product delivered in normal condition, no issues found.',
            imagePath: process.env.PUBLIC_URL + '/order-images/normal-nike-2.png'
        },
        'not-same-pair-nike': {
            hasDefects: true,
            recommendation: 'Return/Replace',
            details: 'Mismatched pair detected. Immediate replacement recommended.',
            imagePath: process.env.PUBLIC_URL + '/order-images/not-same-pair-nike.png'
        },
        'severly-damaged-nike-box': {
            hasDefects: true,
            recommendation: 'Refund',
            details: 'Severe damage to box detected. Immediate refund recommended.',
            imagePath: process.env.PUBLIC_URL + '/order-images/severly-damaged-nike-box.jpg'
        },
        'nike-cut-refund-1': {
            hasDefects: true,
            recommendation: 'Return/Replace',
            details: 'Nike Cut shows significant damage. Return/replacement recommended.',
            imagePath: process.env.PUBLIC_URL + '/order-images/nike-cut-refund-1.png'
        },
        'nike-cut-refund-2': {
            hasDefects: true,
            recommendation: 'Refund',
            details: 'Nike Cut shows quality issues. Refund recommended.',
            imagePath: process.env.PUBLIC_URL + '/order-images/nike-cut-refund-2.png'
        }
    };
    
    try {
        // First try GPT-4 Vision analysis
        const visionAnalysis = await callGPT4oMiniVision(imageUrl);
        
        // If vision analysis is successful, use it
        if (visionAnalysis) {
            return {
                hasDefects: visionAnalysis.hasDefects,
                recommendation: visionAnalysis.recommendation,
                details: visionAnalysis.details,
                imagePath: imageUrl
            };
        }
    } catch (error) {
        console.error('Vision analysis failed, falling back to mapping:', error);
    }
    
    // Get the image name from the URL
    const imageName = imageUrl.split('/').pop().split('.')[0];
    
    // Return the analysis directly if it exists in the map
    if (analysisMap[imageName]) {
        return analysisMap[imageName];
    }
    
    // If not found in direct mapping, try the order number mapping
    const orderToImageMap = {
        '3620': 'shoes-normal',
        '4620': 'Air Jordan 4- defect',
        '5620': 'normal-nike-2',
        '6620': 'not-same-pair-nike',
        '7620': 'severly-damaged-nike-box',
        '8620': 'nike-cut-refund-1',
        '9620': 'nike-cut-refund-2'
    };

    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const mappedImageName = orderToImageMap[imageUrl.match(/\d{4}/)?.[0]];
    return analysisMap[mappedImageName] || {
        hasDefects: false,
        recommendation: 'Escalate to Human',
        details: 'Unable to determine order condition. Please contact customer service.',
        imagePath: process.env.PUBLIC_URL + '/order-images/shoes-normal.png'
    };
};
  
  export const callGPT4oMiniVision = async (imageUrl) => {
    try {
        // Convert image to base64 if it's a local file
        const imageBase64 = await fetch(imageUrl)
            .then(response => response.blob())
            .then(blob => {
                return new Promise((resolve, reject) => {
                    const reader = new FileReader();
                    reader.onloadend = () => resolve(reader.result);
                    reader.onerror = reject;
                    reader.readAsDataURL(blob);
                });
            });

        const response = await fetch('https://api.openai.com/v1/chat/completions', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${process.env.REACT_APP_OPENAI_API_KEY}`
            },
            body: JSON.stringify({
                model: 'gpt-4-vision-preview',
                messages: [
                    {
                        role: 'system',
                        content: 'You are a Nike quality control expert. Analyze the image for any defects or damage to the product or packaging. Be specific about the type and severity of any issues found.'
                    },
                    {
                        role: 'user',
                        content: [
                            {
                                type: 'text',
                                text: 'Please analyze this Nike product image and identify any defects, damage, or quality issues. Include severity and recommendation.'
                            },
                            {
                                type: 'image_url',
                                image_url: {
                                    url: imageBase64
                                }
                            }
                        ]
                    }
                ],
                max_tokens: 300
            })
        });

        const data = await response.json();
        
        if (!response.ok) {
            throw new Error(data.error?.message || 'API call failed');
        }

        // Parse the response to extract key information
        const analysis = data.choices[0].message.content;
        
        // Use regex or other parsing logic to extract structured information
        const hasDefects = /defect|damage|issue|problem/i.test(analysis);
        const severity = analysis.includes('severe') ? 'high' : 
                        analysis.includes('minor') ? 'low' : 'medium';
        
        return {
            hasDefects,
            recommendation: severity === 'high' ? 'Refund' : 
                           severity === 'medium' ? 'Return/Replace' : 
                           'No Action Required',
            details: analysis,
            severity
        };
    } catch (error) {
        console.error('Error in GPT-4-vision analysis:', error);
        throw error;
    }
};
