import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import Navbar from "./component/Navbar.jsx";
import Footer from "./component/Footer.jsx";
import PreLoader from "./component/PreLoader.jsx";

import "remixicon/fonts/remixicon.css";
import "animate.css";
import AOS from "aos";
import "aos/dist/aos.css";

AOS.init({
  duration: 1100,
  easing: "ease-out-cubic",
  once: true,
  offset: 60,
});

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <PreLoader />
    <div className="relative min-h-screen bg-[#09090b] bg-grid-pattern">
      {/* Ambient radial gradient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 -z-0 h-[520px] bg-[radial-gradient(ellipse_80%_50%_at_50%_-10%,rgba(124,58,237,0.22),transparent)]"
      />
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Navbar />
        <App />
        <Footer />
      </div>
    </div>
  </StrictMode>
);
