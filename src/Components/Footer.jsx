"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { FaFacebookF, FaInstagram } from "react-icons/fa";

import "./Footer.css";

import footerImage from "@/Images/footer-image.png";

function Footer() {
  return (
    <footer className="footer-section">
      <div className="footer-glass">
        <motion.div
          className="footer-left"
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <Image
            src={footerImage}
            alt="White Dental Footer"
            className="footer-image"
            priority
          />
        </motion.div>

        <motion.div
          className="footer-right"
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
        >
          <h2>White Dental & Aesthetics</h2>

          <div className="footer-nav">
            <a href="#home">Home</a>
            <a href="#about">About Us</a>
            <a href="#services">Services</a>
            <a href="#reviews">Reviews</a>
          </div>

          <div className="footer-contact">
            <p>
              <strong>Address:</strong> Shop no 3, China Chowk, Kashmir Road,
              opposite Punjab College, near Passport Office,
              Zeeshan Colony, Sialkot, 51380
            </p>

            <p className="footer-phone">
              +92 328 7150008
            </p>
          </div>

          <div className="footer-socials">
            <motion.a
              href="https://www.facebook.com/share/18p9DMqTeF/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              whileHover={{ scale: 1.2, y: -3 }}
              whileTap={{ scale: 0.95 }}
            >
              <FaFacebookF />
            </motion.a>

            <motion.a
              href="https://www.instagram.com/the.white.dental.clinic?igsh=MXMyenl6NnVjbjdvMQ=="
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              whileHover={{ scale: 1.2, y: -3 }}
              whileTap={{ scale: 0.95 }}
            >
              <FaInstagram />
            </motion.a>
          </div>
        </motion.div>

        <motion.div
          className="footer-bottom"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.4 }}
        >
          © 2026–2031 White Dental & Aesthetics | Design & Developed by Hamid Mehmood
        </motion.div>
      </div>
    </footer>
  );
}

export default Footer;