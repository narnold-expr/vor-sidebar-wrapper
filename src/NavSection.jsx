// NavSection.jsx
// A group of NavItems, optionally preceded by a divider and section label.
// The first section typically passes showDivider={false}.
//
// The <ul> carries an aria-label when the section has a visible label, so
// screen readers announce "Configuration, list, 4 items" on entry.
//
// Props:
//   label        — visible section heading (optional)
//   items        — array of NavItem data
//   showDivider  — render the leading divider (default true)

import NavItem from "./NavItem";
import { keyFor } from "./keyFor";

export default function NavSection({ label, items = [], showDivider = true }) {
  return (
    <>
      {showDivider && <div className="app-sidebar__divider" role="separator" />}
      {label && <p className="app-sidebar__section-label">{label}</p>}
      {items.length > 0 && (
        <ul className="app-sidebar__list" aria-label={label || undefined}>
          {items.map((item, i) => (
            <NavItem key={keyFor(item, i)} {...item} />
          ))}
        </ul>
      )}
    </>
  );
}