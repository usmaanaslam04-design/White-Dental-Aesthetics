"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import "./AboutSection.css";

import aboutInstruments from "@/Images/about-instruments.png";
import tooth from "@/Images/tooth.png";

function AboutSection() {
  return (
    <section id="about" className="about-section">

      <motion.div
        className="about-image-wrapper"
        initial={{ opacity: 0, x: -80 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease: "easeOut" }}
      >
        <Image
          src={aboutInstruments}
          alt="Dental Instruments"
          className="about-image"
          priority
        />
      </motion.div>

      <motion.div
        className="about-content"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
      >
        <p>
          Hello, I'm Dr. Usman, founder of White Dental & Aesthetics.
        </p>

        <p>
          My vision was simple — a place where patients feel heard,
          comfortable, and genuinely cared for. At White Dental,
          we don't just treat teeth, we build relationships built
          on trust, compassion, and honest care.
        </p>

        <p>
          Whether it's a routine visit or a complete smile
          transformation — you are in safe, experienced hands.
        </p>

        <p>
          Thank you for trusting us with your smile.
        </p>

        <p className="about-signature">
  — Dr. Usman, Dental Surgeon & Founder
</p>
      </motion.div>

      <motion.div
        className="about-tooth-wrapper"
        initial={{ opacity: 0, x: 80 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, ease: "easeOut", delay: 0.3 }}
        animate={{
          y: [0, -12, 0],
        }}
      >
        <Image
          src={tooth}
          alt="Tooth"
          className="about-tooth"
          priority
        />
      </motion.div>

    </section>
  );
}

export default AboutSection;