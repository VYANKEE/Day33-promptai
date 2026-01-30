require('dotenv').config();
const express = require('express');
const cors = require('cors');
const OpenAI = require('openai');

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;

// NVIDIA Client Setup
const openai = new OpenAI({
  apiKey: process.env.NVIDIA_API_KEY, 
  baseURL: 'https://integrate.api.nvidia.com/v1',
});

app.post('/api/improve-prompt', async (req, res) => {
  // 👇 Language variable yahan receive kar rahe hain
  const { originalPrompt, promptType, outputStyle, length, behavior, language } = req.body;

  console.log(`[Request] Type: ${promptType} | Lang: ${language} | Model: Qwen 80B`);

  const systemInstruction = `
    You are a World-Class Prompt Engineer using the Qwen AI model.
    YOUR GOAL: Rewrite the user's raw prompt into a highly effective, structured prompt.
    
    SETTINGS:
    - Context: ${promptType}
    - Tone: ${outputStyle}
    - Complexity: ${length}
    - Creativity Level: ${behavior}
    - OUTPUT LANGUAGE: ${language} (CRITICAL: The final prompt must be in this language)

    FORMAT YOUR RESPONSE IN MARKDOWN:
    # Role
    [Assign a persona]
    
    # Task
    [Precise goal]
    
    # Context
    [Necessary background]
    
    # Improved Prompt
    [The final polished prompt written STRICTLY in ${language}]
  `;

  try {
    const completion = await openai.chat.completions.create({
      // 👇 Qwen Model ID
      model: "qwen/qwen3-next-80b-a3b-instruct", 
      messages: [
        { role: "user", content: systemInstruction },
        { role: "user", content: `Here is the raw prompt to improve: "${originalPrompt}"` }
      ],
      temperature: 0.6,
      top_p: 0.7,
      max_tokens: 4096,
      stream: false
    });

    const improvedPrompt = completion.choices[0]?.message?.content;
    res.json({ success: true, improvedPrompt });

  } catch (error) {
    console.error("NVIDIA API Error:", error);
    res.status(500).json({ 
      success: false, 
      error: error.message || "Model failed to load" 
    });
  }
});

app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));