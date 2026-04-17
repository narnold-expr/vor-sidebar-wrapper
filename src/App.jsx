import SidebarNav from "./SidebarNav";
import { sidebarSections } from "./navData";

export default function App() {
  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      <SidebarNav sections={sidebarSections} />
      <div style={{ padding: "2rem", flex: 1 }}>
        <h1>Test App</h1>
      </div>
    </div>
  );
}