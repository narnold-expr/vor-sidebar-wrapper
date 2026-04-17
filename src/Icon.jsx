// Icon.jsx
// Renders an SVG icon by name, looking up the path in the icon registry.
// Returns null for unknown names so a typo in data doesn't crash the tree.
// Logs a console warning in development to help catch typos early.

import { iconPaths } from "./icons";

export default function Icon({ name, viewBox = "0 0 24 24", title }) {
  const path = iconPaths[name];

  if (!path) {
    if (
      name &&
      typeof process !== "undefined" &&
      process.env &&
      process.env.NODE_ENV !== "production"
    ) {
      // eslint-disable-next-line no-console
      console.warn(`<Icon>: unknown iconName "${name}"`);
    }
    return null;
  }

  // If a title is provided, the icon is meaningful and needs an accessible
  // name. Otherwise it's decorative and hidden from assistive tech.
  const a11yProps = title
    ? { role: "img", "aria-label": title }
    : { "aria-hidden": "true", focusable: "false" };

  return (
    <svg viewBox={viewBox} {...a11yProps}>
      <path d={path} />
    </svg>
  );
}
