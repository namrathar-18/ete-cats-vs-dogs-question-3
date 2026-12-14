const assert = require("assert");

async function run() {
  const app = require("../server");
  assert.ok(app);
  assert.equal(typeof app, "function");
  console.log("Application smoke test passed");
}

run().catch((error) => {
  console.error(error);
  process.exit(1);
});
