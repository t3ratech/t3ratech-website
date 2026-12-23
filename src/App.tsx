import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Layout } from "./Layout";
import { Home } from "./pages/Home";
import { WhatsAppGroups } from "./pages/WhatsAppGroups";
import { Nfts } from "./pages/Nfts";
import { GumroadProducts } from "./pages/GumroadProducts";
import { ChromeWebstore } from "./pages/ChromeWebstore";
import { Mcp } from "./pages/Mcp";
import { MarketPulse } from "./pages/MarketPulse";
import { WavePay } from "./pages/WavePay";
import { Sitesmith } from "./pages/Sitesmith";
import { Batika } from "./pages/Batika";
import { PowerTesting } from "./pages/PowerTesting";
import { AgentOs } from "./pages/AgentOs";
import { Marketplace } from "./pages/Marketplace";
import { AgentSkills } from "./pages/AgentSkills";
import { Privacy } from "./pages/Privacy";
import { Terms } from "./pages/Terms";
import "./styles.css";

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="whatsapp-groups" element={<WhatsAppGroups />} />
          <Route path="nfts" element={<Nfts />} />
          <Route path="gumroad" element={<GumroadProducts />} />
          <Route path="extensions" element={<ChromeWebstore />} />
          {/* The old path stays reachable; it was linked from published listings. */}
          <Route path="chrome" element={<Navigate to="/extensions" replace />} />
          <Route path="mcp" element={<Mcp />} />
          <Route path="market-pulse" element={<MarketPulse />} />
          <Route path="wavepay" element={<WavePay />} />
          <Route path="sitesmith" element={<Sitesmith />} />
          <Route path="batika" element={<Batika />} />
          <Route path="power-testing" element={<PowerTesting />} />
          <Route path="konekted" element={<Navigate to="/batika" replace />} />
          <Route path="agent-os" element={<AgentOs />} />
          <Route path="marketplace" element={<Marketplace />} />
          <Route path="skills" element={<AgentSkills />} />
          <Route path="privacy" element={<Privacy />} />
          <Route path="terms" element={<Terms />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
