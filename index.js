require('dotenv').config();
const { classify_intent } = require('./classifier');
const { route_and_respond } = require('./router');
const { log_interaction } = require('./logger');

// 15 Test Cases
const testMessages = [
  "How do I set up a Kubernetes cluster with Terraform?",
  "Can you write a short story about a robot learning to paint?",
  "What is the standard deviation of the following data set: [10, 12, 23, 23, 16, 23, 21, 16]?",
  "I'm having trouble with my recent order. It hasn't arrived yet.",
  "Write a poem about the sound of rain on a tin roof.",
  "Help me debug this Python function that keeps throwing a KeyError.",
  "Calculate the compound interest for $5000 at 5% for 10 years.",
  "What are your business hours for the support center?",
  "Something is wrong with my account login.",
  "Once upon a time in a galaxy far, far away...",
  "Can you explain the difference between a SQL and NoSQL database?",
  "The weather today is quite strange, don't you think?",
  "Solve for x: 2x + 5 = 15.",
  "Tell me a joke about a developer at a coffee shop.",
  "I want to return a product I bought yesterday."
];

/**
 * Processes a single message through the router.
 * @param {string} userMessage - The message to process.
 */
async function processMessage(userMessage) {
  console.log(`\n--- Processing Message ---`);
  console.log(`User: ${userMessage}`);

  const intent = await classify_intent(userMessage);
  console.log(`Detected Intent: ${intent}`);

  const response = await route_and_respond(intent, userMessage);
  console.log(`Expert Response: ${response.substring(0, 100)}${response.length > 100 ? '...' : ''}`);

  log_interaction({
    userMessage,
    intent,
    response
  });
}

/**
 * Runs the test suite.
 */
async function runTests() {
  console.log("Starting LLM-Powered Prompt Router Tests...");
  for (const message of testMessages) {
    await processMessage(message);
    // Add a small delay between tests to avoid hitting rate limits too quickly
    await new Promise(resolve => setTimeout(resolve, 500));
  }
  console.log("\nTests completed! Check 'route_log.jsonl' for details.");
}

// Check if running directly or through CLI arguments
if (process.argv.includes('--test')) {
  runTests();
} else if (process.argv.length > 2) {
  const manualInput = process.argv.slice(2).join(' ');
  processMessage(manualInput);
} else {
  console.log("Usage: node index.js --test OR node index.js 'your message here'");
}
