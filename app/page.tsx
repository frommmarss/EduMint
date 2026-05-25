import dynamic from "next/dynamic";
import WalletConnect from "@/components/WalletConnect";
import Quiz from "@/components/Quiz";

export default function Home() {
  return (
    <>
      <header className="site-header">
        <div className="site-header__container">
          <div className="site-header__logo">
            <span className="site-header__logo-icon">🎓</span>
            <span className="site-header__logo-text">EduMint</span>
          </div>
          <div className="site-header__actions">
            <WalletConnect />
          </div>
        </div>
      </header>

      <main className="site-main">
        <div className="site-main__container">
          <Quiz />
        </div>
      </main>

      <footer className="site-footer">
        <p>© 2026 EduMint. Built for Monad Testnet.</p>
      </footer>
    </>
  );
}
