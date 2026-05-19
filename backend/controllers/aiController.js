import { analyzeWithAI } from '../services/aiService.js';

export const analyzeComplaintAI = async (req, res) => {
  try {
    const { title, description, category } = req.body;
    
    if (!title || !description || !category) {
      return res.status(400).json({ message: 'Missing required fields for analysis.' });
    }

    const aiResult = await analyzeWithAI(title, description, category);
    res.json(aiResult);
  } catch (error) {
    res.status(500).json({ message: error.message || 'AI Analysis failed' });
  }
};
