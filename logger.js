const fs = require('fs');
const path = require('path');

const logFile = path.join(__dirname, 'route_log.jsonl');

/**
 * Logs the interaction to a .jsonl file.
 * @param {Object} data - Interaction data (userMessage, intent, response).
 */
function log_interaction(data) {
  const logEntry = JSON.stringify({
    timestamp: new Date().toISOString(),
    ...data,
  }) + '\n';

  fs.appendFileSync(logFile, logEntry, 'utf8');
}

module.exports = { log_interaction };
