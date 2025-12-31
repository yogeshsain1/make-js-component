#!/usr/bin/env node
// Wrapper to load the ESM CLI entry (`make-js-component.mjs`) when executed with `node cmd/make-js-component.js`
(async () => {
  try {
    await import("./make-js-component.mjs");
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
})();
