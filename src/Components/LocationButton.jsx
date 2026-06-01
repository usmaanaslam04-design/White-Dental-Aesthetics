"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import "./LocationButton.css";

const GOOGLE_MAPS_URL =
  "https://www.google.com/maps/place/The+White+Dental+and+Aesthetic+Clinic/@32.5022707,74.5043749,16z/data=!4m9!1m2!2m1!1sShop+no+3+China+Chowk+Kashmir+Road+opposite+Punjab+College+near+Passport+Office+Zeeshan+Colony+Sialkot+51380!3m5!1s0x391ee9c5ff171c23:0xed2c3ca8eaf9c084!8m2!3d32.5019302!4d74.499101!16s%2Fg%2F11z4qs5n65?entry=ttu&g_ep=EgoyMDI2MDUyNy4wIKXMDSoASAFQAw%3D%3D";

function LocationButton() {
  const [showPopup, setShowPopup] = useState(true);

  useEffect(() => {
    const cycle = () => {
      setShowPopup(true);

      const hideTimer = setTimeout(() => {
        setShowPopup(false);

        const showTimer = setTimeout(() => {
          cycle();
        }, 10000);

        return () => clearTimeout(showTimer);
      }, 15000);

      return () => clearTimeout(hideTimer);
    };

    const cleanup = cycle();
    return cleanup;
  }, []);

  return (
    <div className="location-btn-wrapper">
      <AnimatePresence>
        {showPopup && (
          <motion.div
            className="location-popup"
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 10 }}
            transition={{ duration: 0.3 }}
          >
            Find Us Here
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        className="location-btn"
        onClick={() => window.open(GOOGLE_MAPS_URL, "_blank")}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="currentColor"
          width="26"
          height="26"
        >
          <path
            fillRule="evenodd"
            d="M11.54 22.351l.07.04.028.016a.76.76 0 00.723 0l.028-.015.071-.041a16.975 16.975 0 001.144-.742 19.58 19.58 0 002.683-2.282c1.944-2.079 3.218-4.402 3.218-6.853a7.5 7.5 0 00-15 0c0 2.451 1.274 4.774 3.218 6.853a19.58 19.58 0 002.682 2.282 16.975 16.975 0 001.145.742zM12 13.5a3 3 0 100-6 3 3 0 000 6z"
            clipRule="evenodd"
          />
        </svg>
      </motion.button>
    </div>
  );
}

export default LocationButton;