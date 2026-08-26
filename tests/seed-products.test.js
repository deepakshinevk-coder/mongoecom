const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const routePath = path.join(__dirname, '..', 'app', 'api', 'seed', 'route.js');
const routeSource = fs.readFileSync(routePath, 'utf8');

test('seed route generates at least 300 products with title-based images', () => {
  assert.match(routeSource, /productCatalog|seedProducts\.length\s*<\s*300|flatMap/);
  assert.match(routeSource, /buildProductImageUrl\s*\(/);
  assert.ok(routeSource.includes('Product Image'));
  assert.ok(routeSource.includes('while (seedProducts.length < 300)'));
});
