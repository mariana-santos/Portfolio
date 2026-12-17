import { lazy, Suspense } from "react";
import { Route, Routes } from "react-router-dom";

import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import SocialMedia from "../components/SocialMedia";
import Email from "../components/Email";

import Home from "../pages/Home";
import { useConfig } from "../contexts/config";

// Only downloaded when visited, together with its form and toast libraries.
const Contact = lazy(() => import("../pages/Contact"));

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
            <Route
              path="/contact"
              element={
                // Holds the space so the footer does not jump while the page loads.
                <Suspense fallback={<div style={{ minHeight: "100vh" }} />}>
                  <Contact />
                </Suspense>
              }
            />
          </Routes>
        </main>

        <Footer />
      </div>
    </div>
  );
}
