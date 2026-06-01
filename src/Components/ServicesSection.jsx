"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import "./ServicesSection.css";

import wavesImage from "@/Images/waves-image.png";
import rootCanal from "@/Images/root-canal.png";
import filling from "@/Images/filling.png";
import bridge from "@/Images/bridge.png";
import extraction from "@/Images/extraction.png";
import denture from "@/Images/denture.png";
import implant from "@/Images/implant.png";
import bleaching from "@/Images/bleaching.png";
import braces from "@/Images/braces.png";
import smile from "@/Images/smile.png";
import tmpds from "@/Images/tmpds.png";

function ServicesSection() {
  return (
    <section id="services" className="services-section">
      <div className="services-bg-image">
        <Image
          src={wavesImage}
          alt="Background Waves"
          className="waves-image"
          priority
        />
      </div>

      <div className="services-container">
        <motion.h2
          className="services-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          Services We Provide
        </motion.h2>

        <div className="services-grid">
          {[
            { h3: "Root Canal", src: rootCanal, alt: "Root Canal", p: "Save infected teeth and eliminate pain while preserving your natural smile." },
            { h3: "Fillings / Laser Filling", src: filling, alt: "Fillings", p: "Restore damaged teeth with modern, durable and minimally invasive fillings." },
            { h3: "Crown & Bridge", src: bridge, alt: "Crown and Bridge", p: "Strengthen and replace damaged or missing teeth with natural-looking restorations." },
            { h3: "Extraction / Surgical Extraction", src: extraction, alt: "Extraction", p: "Safe and comfortable removal of problematic or impacted teeth when necessary." },
            { h3: "Denture", src: denture, alt: "Denture", p: "Custom-designed dentures that restore function, comfort and confidence." },
            { h3: "Implant", src: implant, alt: "Implant", p: "Permanent tooth replacement solution designed to look and feel natural." },
            { h3: "Bleaching / Scaling / Polishing", src: bleaching, alt: "Bleaching Scaling Polishing", p: "Professional cleaning and whitening treatments for a brighter, healthier smile." },
            { h3: "Braces", src: braces, alt: "Braces", p: "Correct alignment issues and achieve a healthier, straighter smile." },
            { h3: "Smile Makeover & Rehabilitation", src: smile, alt: "Smile Makeover", p: "Comprehensive treatment plans tailored to restore, enhance and transform your smile." },
            { h3: "TMPDS Management", src: tmpds, alt: "TMPDS Management", p: "Advanced care for jaw pain, joint dysfunction and related facial discomfort." },
          ].map((card, index) => (
            <motion.div
              key={index}
              className="service-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: "easeOut", delay: index * 0.08 }}
            >
              <div className="service-card-header">
                <h3>{card.h3}</h3>
                <Image
                  src={card.src}
                  alt={card.alt}
                  className="service-card-image"
                />
              </div>
              <p>{card.p}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ServicesSection;