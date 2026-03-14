require('dotenv').config();
const { OpenAI } = require('openai');
const fs = require('fs');
const path = require('path');

const prompts = JSON.parse(fs.readFileSync(path.join(__dirname, 'prompts.json'), 'utf8'));

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

/**
 * Routes the message to an expert persona and gets a response.
 * @param {string} intent - The classified intent.
 * @param {string} userMessage - The original user message.
 * @returns {Promise<string>} - The expert response.
 */
async function route_and_respond(intent, userMessage) {
  // If intent is unclear, respond with the predefined clarification message
  if (intent === 'unclear') {
    return prompts.expert_prompts.unclear;
  }

  const systemPrompt = prompts.expert_prompts[intent];

  try {
    const response = await openai.chat.completions.create({
      model: "gpt-4o", // More capable model for the specialized response
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userMessage },
      ],
    });

    return response.choices[0].message.content;
  } catch (error) {
    console.error(`Error fetching response for intent '${intent}':`, error.message);
    return "I encountered an error while processing your request. Please try again later.";
  }
}

module.exports = { route_and_respond };
