
import type { ReactNode } from "react";
import Sidebar from "./Sidebar";
import Header from "./Header";

interface Props {
  children: ReactNode;
}

export default function DashboardLayout({ children }: Props) {
  return (
    <div className="app">
      <Sidebar />

      <main className="main">
        <Header />
        {children}

        <footer>
          ATHENA FITNESS <span>•</span> BUILT FOR CONSISTENCY
        </footer>
      </main>
    </div>
  );
}
