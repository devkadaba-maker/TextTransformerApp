const express = require('express');
const { GoogleGenerativeAI } = require('@google/generative-ai');

const router = express.Router();

// Initialize Gemini AI
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// Validation middleware
const validateTransformRequest = (req, res, next) => {
  const { text, transformation } = req.body;
  
  if (!text || typeof text !== 'string') {
    return res.status(400).json({ 
      error: 'Text is required and must be a string' 
    });
  }
  
  if (!transformation || typeof transformation !== 'string') {
    return res.status(400).json({ 
      error: 'Transformation type is required and must be a string' 
    });
  }
  
  if (text.trim().length === 0) {
    return res.status(400).json({ 
      error: 'Text cannot be empty' 
    });
  }
  
  if (text.length > 10000) {
    return res.status(400).json({ 
      error: 'Text is too long. Maximum 10,000 characters allowed.' 
    });
  }
  
  next();
};

// Transform text using Gemini AI
router.post('/', validateTransformRequest, async (req, res) => {
  try {
    const { text, transformation } = req.body;
    
    // Check if API key is configured
    if (!process.env.GEMINI_API_KEY) {
      return res.status(500).json({ 
        error: 'Gemini API key not configured' 
      });
    }
    
    // Create prompt based on transformation type
    const prompt = createPrompt(text, transformation);
    
    // Generate content using Gemini
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const transformedText = response.text();
    
    res.json({
      success: true,
      transformedText: transformedText.trim(),
      originalText: text,
      transformation: transformation
    });
    
  } catch (error) {
    console.error('Transform error:', error);
    console.error('Error details:', {
      message: error.message,
      code: error.code,
      status: error.status,
      stack: error.stack
    });
    
    // Handle specific Gemini API errors
    if (error.message.includes('API_KEY_INVALID')) {
      return res.status(500).json({ 
        error: 'Invalid API key. Please check your Gemini API configuration.' 
      });
    }
    
    if (error.message.includes('QUOTA_EXCEEDED')) {
      return res.status(429).json({ 
        error: 'API quota exceeded. Please try again later.' 
      });
    }
    
    if (error.message.includes('SAFETY')) {
      return res.status(400).json({ 
        error: 'Content blocked due to safety concerns. Please try different text.' 
      });
    }
    
    // Return more detailed error for debugging
    res.status(500).json({ 
      error: 'Failed to transform text. Please try again.',
      details: error.message,
      code: error.code || 'UNKNOWN'
    });
  }
});

// Helper function to create prompts for different transformations
function createPrompt(text, transformation) {
  const basePrompt = `Transform the following text according to the specified transformation. 
  Provide only the transformed text without any explanations or additional formatting:
  
  Text: "${text}"
  
  Transformation: ${transformation}`;
  
  switch (transformation.toLowerCase()) {
    case 'summarize':
      return `${basePrompt}\n\nPlease provide a concise summary of the main points.`;
    
    case 'professional tone':
      return `${basePrompt}\n\nPlease rewrite this text in a formal, professional tone suitable for business communication.`;
    
    case 'casual tone':
      return `${basePrompt}\n\nPlease rewrite this text in a casual, friendly tone suitable for informal communication.`;
    
    case 'improve grammar':
      return `${basePrompt}\n\nPlease correct any grammatical errors and improve the overall writing quality.`;
    
    case 'bullet points':
      return `${basePrompt}\n\nPlease convert this text into clear, organized bullet points.`;
    
    case 'translate to spanish':
      return `${basePrompt}\n\nPlease translate this text to Spanish.`;
    
    case 'translate to french':
      return `${basePrompt}\n\nPlease translate this text to French.`;
    
    case 'translate to german':
      return `${basePrompt}\n\nPlease translate this text to German.`;
    
    case 'expand':
      return `${basePrompt}\n\nPlease expand and elaborate on this text, adding more detail and context.`;
    
    case 'simplify':
      return `${basePrompt}\n\nPlease simplify this text, making it easier to understand while maintaining the core message.`;
    
    default:
      return `${basePrompt}\n\nPlease apply the requested transformation to this text.`;
  }
}

module.exports = router;
