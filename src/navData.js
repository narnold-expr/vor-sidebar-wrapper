// navData.js
// Sample navigation data mirroring the original HTML. Pure JSON-serializable
// data — no React, no icon components, no functions. Icons are referenced
// by string name; the names must exist in icons.js.
//
// Every section and item has a stable `id`. IDs are used as React keys and
// are the recommended handle for analytics, route resolution, and a future
// Builder tool that needs to reference specific nodes.

export const sidebarSections = [
  {
    id: "primary",
    // First (unlabeled) section — rendered without a leading divider
    items: [
      { id: "chat",         label: "Chat",         href: "vor-chat.html",         iconName: "chat" },
      { id: "domain-packs", label: "Domain Packs", href: "vor-domain-packs.html", iconName: "domainPacks" },
      { id: "documents",    label: "Documents",    href: "vor-documents.html",    iconName: "documents" },
    ],
  },
  {
    id: "configuration",
    label: "Configuration",
    items: [
      { id: "skills",     label: "Skills",         href: "vor-skills.html",     iconName: "skills" },
      { id: "guardrails", label: "Guardrails",     href: "vor-guardrails.html", iconName: "guardrails" },
      { id: "tools",      label: "Tools Registry", href: "vor-tools.html",      iconName: "tools" },
      { id: "agent",      label: "Agent Settings", href: "vor-agent.html",      iconName: "agent" },
    ],
  },
  {
    id: "build",
    label: "Build",
    items: [
      { id: "workflow",     label: "Workflow Builder",  href: "vor-workflow.html",     iconName: "workflow" },
      { id: "integrations", label: "External Services", href: "vor-integrations.html", iconName: "integrations" },
      { id: "nl2sql",       label: "NL2SQL",            href: "vor-nl2sql.html",       iconName: "nl2sql" },
    ],
  },
  {
    id: "domains",
    label: "Domains",
    items: [
      { id: "soc",   label: "SOC",   href: "vor-soc.html",   iconName: "soc" },
      { id: "nc3",   label: "NC3",   href: "vor-nc3.html",   iconName: "nc3" },
      { id: "afncr", label: "AFNCR", href: "vor-afncr.html", iconName: "afncr", active: true },
      { id: "amxg",  label: "AMXG",  href: "vor-amxg.html",  iconName: "amxg" },
      { id: "idx26", label: "IDX26", href: "vor-idx26.html", iconName: "idx26" },
    ],
  },
  {
    id: "admin",
    label: "Admin",
    items: [
      { id: "providers", label: "LLM Providers", href: "vor-providers.html", iconName: "providers" },
      { id: "sysconfig", label: "System Config", href: "vor-sysconfig.html", iconName: "sysconfig" },
      { id: "profile",   label: "Profile",       href: "vor-profile.html",   iconName: "profile" },
    ],
  },
];
