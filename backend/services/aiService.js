import axios from 'axios';

const MODELS = [
  "deepseek/deepseek-v4-flash:free",
  "meta-llama/llama-3.3-70b-instruct:free",
  "google/gemma-3-27b-it:free",
  "mistralai/mistral-7b-instruct:free",
];

export const analyzeWithAI = async (title, description, category, retries = 0) => {
  if (retries >= MODELS.length) {
    throw new Error("All AI models failed.");
  }
  
  const model = MODELS[retries];
  
  try {
    const prompt = `
      Analyze the following complaint:
      Title: "${title}"
      Description: "${description}"
      Category: "${category}"

      Provide a JSON response ONLY with the following exact keys:
      {
        "priority": "High/Medium/Low",
        "department": "Recommended department name to handle this",
        "summary": "A 1-sentence summary of the issue",
        "autoResponse": "A polite, professional 2-sentence auto-reply to the user acknowledging the issue."
      }
      
      Do not include any other text or markdown formatting outside the JSON object.
    `;

    const response = await axios.post(
      'https://openrouter.ai/api/v1/chat/completions',
      {
        model: model,
        messages: [{ role: 'user', content: prompt }],
        response_format: { type: 'json_object' }
      },
      {
        headers: {
          'Authorization': `Bearer ${process.env.OPEN_API}`,
          'Content-Type': 'application/json',
          'HTTP-Referer': 'http://localhost:5000',
          'X-Title': 'AI Complaint System'
        },
        timeout: 15000
      }
    );

    let result = response.data.choices[0].message.content;
    
    // Clean up if the model wrapped it in markdown code blocks
    if (result.includes('```json')) {
      result = result.replace(/```json/g, '').replace(/```/g, '').trim();
    }
    
    return JSON.parse(result);
  } catch (error) {
    console.warn(`Model ${model} failed, switching to fallback...`);
    return analyzeWithAI(title, description, category, retries + 1);
  }
};
