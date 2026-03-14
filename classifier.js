require('dotenv').config();
const { OpenAI } = require('openai');
const fs = require('fs');
const path = require('path');

const prompts = JSON.parse(fs.readFileSync(path.join(__dirname, 'prompts.json'), 'utf8'));

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

/**
 * Classifies the user intent using the LLM.
 * @param {string} userMessage - The message to classify.
 * @returns {Promise<string>} - The classified intent.
 */
async function classify_intent(userMessage) {
  try {
    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini", // Lightweight model for classification
      messages: [
        { role: "system", content: prompts.classifier_prompt },
        { role: "user", content: userMessage },
      ],
      response_format: { type: "json_object" },
    });

    const content = response.choices[0].message.content;
    const result = JSON.parse(content);

    // Validate that the returned intent is one of our expected categories
    const validIntents = Object.keys(prompts.expert_prompts);
    if (result.intent && validIntents.includes(result.intent)) {
      return result.intent;
    }

    console.warn(`Unexpected intent returned: ${result.intent}. Defaulting to 'unclear'.`);
    return 'unclear';
  } catch (error) {
    console.error("Error classifying intent:", error.message);
    // Gracefully handle malformed LLM responses or API errors by defaulting to 'unclear'
    return 'unclear';
  }
}

module.exports = { classify_intent };
