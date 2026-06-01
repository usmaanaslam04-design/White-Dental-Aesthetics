"use client";

import { FaWhatsapp } from "react-icons/fa";
import LocationButton from "./LocationButton";

const FloatingButton = () => {
  return (
    <div className="floating-buttons-wrapper">
      <LocationButton />

      <a
        href="https://wa.me/923287150008"
        target="_blank"
        rel="noopener noreferrer"
        className="whatsapp-floating-btn"
        aria-label="Chat on WhatsApp"
      >
        <FaWhatsapp />
      </a>
    </div>
  );
};

export default FloatingButton;