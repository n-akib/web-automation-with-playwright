function log(message, payload) {
  const timestamp = new Date().toISOString();
  const suffix = payload ? ` ${JSON.stringify(payload)}` : '';
  console.log(`[${timestamp}] ${message}${suffix}`);
}

module.exports = {
  log
};
