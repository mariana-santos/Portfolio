import { Route, Routes } from "react-router-dom";

import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import SocialMedia from "../components/SocialMedia";
import Email from "../components/Email";

import Home from "../pages/Home";
import { useConfig } from "../contexts/config";

export default function AppLayout() {
  const { theme } = useConfig();

  return (
    <div className={`container-all ${theme}-theme`} id="smooth-wrapper">
      <Navbar />
      <SocialMedia />
      <Email />
      <div id="smooth-content">
        <main>
          <Routes>
            <Route element={<Home />} path="/" />
            <Route element={<Home />} path="/projects/:projectId" />
          </Routes>
        </main>

        <Footer />
      </div>
    </div>
  );
}
