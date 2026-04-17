// NavItem.jsx
// A single sidebar link rendered as an <li><a>. Recurses for nested items.
// Class names match the original HTML exactly so existing CSS applies
// without modification.
//
// Props:
//   id        — stable identifier (preferred for React key)
//   href      — link target
//   label     — visible text
//   iconName  — key in icons.js registry (optional)
//   active    — highlights item and sets aria-current="page"
//   items     — optional array of nested NavItem data

import Icon from "./Icon";
import { keyFor } from "./keyFor";

export default function NavItem({
  href,
  label,
  iconName,
  active = false,
  items,
}) {
  const linkClass = `app-sidebar__link${active ? " app-sidebar__link--active" : ""}`;
  const hasChildren = Array.isArray(items) && items.length > 0;

  return (
    <li className="app-sidebar__item">
      <a
        href={href}
        className={linkClass}
        aria-current={active ? "page" : undefined}
      >
        {iconName && <Icon name={iconName} />}
        <span className="app-sidebar__label">{label}</span>
      </a>

      {hasChildren && (
        <ul
          className="app-sidebar__sublist"
          aria-label={label ? `${label} submenu` : undefined}
        >
          {items.map((child, i) => (
            <NavItem key={keyFor(child, i)} {...child} />
          ))}
        </ul>
      )}
    </li>
  );
}