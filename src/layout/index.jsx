import { Route, Routes, BrowserRouter } from "react-router-dom";

import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import SocialMedia from "../components/SocialMedia";
import Email from "../components/Email";

import Home from "../pages/Home";
import Contact from "../pages/Contact";
import CV from "../pages/CV";
import { useConfig } from "../contexts/config";

export default function AppLayout() {
  const { theme } = useConfig();

  return (
    <div className={`container-all ${theme}-theme`} id="smooth-wrapper">
      <BrowserRouter>
        <Navbar />
        <SocialMedia />
        <Email />
        <div id="smooth-content">
          <Routes>
            <Route element={<Home />} path="/" />
            <Route element={<Contact />} path="/contact" />
            <Route element={<CV />} path="/resume" />
          </Routes>

          <Footer />
        </div>
      </BrowserRouter>
    </div>
  );
}
