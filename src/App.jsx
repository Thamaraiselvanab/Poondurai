import Header from "./components/Header";
import Hero from "./components/Hero";
import Heritage from "./components/Heritage";
import KulaGuru from "./components/KulaGuru";
import ClanGrandeur from "./components/ClanGrandeur";
import Temples from "./components/Temples";
import { LanguageProvider } from "./context/LanguageContext";

function App() {
  return (
    <LanguageProvider>
      <div className="min-h-screen bg-sacred">
        <Header />
        <Hero />
        <Heritage />
        <Temples />
        <ClanGrandeur />
        <KulaGuru />
      </div>
    </LanguageProvider>
  );
}

export default App;
