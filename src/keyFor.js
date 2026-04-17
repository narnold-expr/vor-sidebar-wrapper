// keyFor.js
// Returns a React key for a nav node, preferring the stable `id` from data.
// Falls back to `href`/`label` so a component tree with incomplete data
// still renders, and warns in development so missing IDs surface early.

export function keyFor(node, fallbackIndex) {
  if (node && node.id) return node.id;

  if (
    typeof process !== "undefined" &&
    process.env &&
    process.env.NODE_ENV !== "production"
  ) {
    // eslint-disable-next-line no-console
    console.warn(
      "Nav node is missing a stable `id`; falling back to href/label/index. " +
        "Add an `id` in navData.js to avoid key collisions.",
      node
    );
  }

  return (node && (node.href || node.label)) || `node-${fallbackIndex}`;
}
