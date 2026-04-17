// SidebarNav.jsx
// Main sidebar container. Takes a `sections` array of plain data objects
// and an optional `onCollapse` handler for the collapse button.
//
// Section shape: { id?, label?, items: NavItemData[] }
// Item shape:    { id?, label, href, iconName?, active?, items? }

import NavSection from "./NavSection";
import Icon from "./Icon";
import { keyFor } from "./keyFor";

export default function SidebarNav({ sections = [], onCollapse }) {
  return (
    <aside className="app-sidebar" aria-label="Side navigation">
      <div className="app-sidebar__collapse">
        <button
          className="icon-btn"
          type="button"
          title="Collapse sidebar"
          aria-label="Collapse sidebar"
          onClick={onCollapse}
        >
          <Icon name="collapse" />
        </button>
      </div>

      <nav className="app-sidebar__nav" aria-label="Application navigation">
        {sections.map((section, i) => (
          <NavSection
            key={keyFor(section, i)}
            label={section.label}
            items={section.items}
            showDivider={i !== 0}
          />
        ))}
      </nav>
    </aside>
  );
}