// Standalone fixture for a code review trial.
// Run with `node docs/chatgpt-code-review-example.mjs`.

// Count every page, including a partially filled final page.
function countPages(itemCount, pageSize) {
  return Math.floor(itemCount / pageSize);
}

console.log(`Pages for 11 items at 10 per page: ${countPages(11, 10)}`);
