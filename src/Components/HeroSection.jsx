"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import "./HeroSection.css";

import heroImage from "@/Images/hero-image.png";
import mainLogo from "@/Images/main-logo.png";
import textImage from "@/Images/text-image.png";
import subText from "@/Images/sub-text.png";
import heroIcon from "@/Images/hero-icon.png";
import rightImage from "@/Images/right-image.png";

function HeroSection() {
  return (
    <section id="home" className="hero-section">
      <motion.div
        className="hero-image-wrap"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
      >
        <Image
          src={heroImage}
          alt="Hero Banner"
          className="hero-image"
          priority
        />
      </motion.div>

      <motion.div
        className="hero-floating-logo"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: [0, -16, 0] }}
        transition={{
          opacity: { duration: 1, ease: "easeOut" },
          y: { duration: 3, repeat: Infinity, ease: "easeInOut" },
        }}
      >
        <Image
          src={mainLogo}
          alt="White Dental Logo"
          className="floating-logo-img"
          priority
        />

        <motion.div
          className="hero-text-image-wrap"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: [0, 16, 0] }}
          transition={{
            opacity: { duration: 1, delay: 0.6, ease: "easeOut" },
            y: { duration: 3, repeat: Infinity, ease: "easeInOut" },
          }}
        >
          <Image
            src={textImage}
            alt="White Dental Text"
            className="hero-text-image"
            priority
          />

          <Image
            src={subText}
            alt="White Dental Sub Text"
            className="hero-sub-text-image"
            priority
          />

          <Image
            src={heroIcon}
            alt="White Dental Features"
            className="hero-icon-image"
            priority
          />

        <div className="hero-action-row">
  <a
    href="https://wa.me/923287150008"
    target="_blank"
    rel="noopener noreferrer"
    className="hero-book-btn"
  >
    Book Your Appointment
  </a>

  <div className="hero-call-box">
    Call: +92 328 7150008
  </div>
</div>
        </motion.div>
      </motion.div>

      <motion.div
        className="hero-right-image-wrap"
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
      >
        <img
          src={rightImage.src}
          alt="Hero Right"
          className="hero-right-image"
        />
      </motion.div>

    </section>
  );
}

export default HeroSection;