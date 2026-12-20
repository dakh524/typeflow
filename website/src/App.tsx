import { useState } from "react";
import { Navbar, PageId } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { HomePage } from "./pages/HomePage";
import { DocsPage } from "./pages/DocsPage";
import { SupportPage } from "./pages/SupportPage";
import { LegalPage } from "./pages/LegalPage";
import { TransferPage } from "./pages/TransferPage";

export function App() {
  const [page, setPage] = useState<PageId>("home");

  const handleNavigate = (nextPage: PageId, hash?: string) => {
    setPage(nextPage);
    if (hash) {
      setTimeout(() => {
        document.querySelector(hash)?.scrollIntoView({ behavior: "smooth" });
      }, 50);
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#090b10] text-slate-100">
      <Navbar currentPage={page} onNavigate={handleNavigate} />
      <main className="flex-1">
        {page === "home" && <HomePage onNavigate={handleNavigate} />}
        {page === "docs" && <DocsPage />}
        {page === "support" && <SupportPage />}
        {page === "transfer" && <TransferPage />}
        {(page === "privacy" || page === "terms" || page === "refund") && (
          <LegalPage type={page} />
        )}
      </main>
      <Footer onNavigate={handleNavigate} />
    </div>
  );
}

export default App;
