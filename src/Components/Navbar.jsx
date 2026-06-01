"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";

import logo from "@/Images/main-logo.png";

function Navbar() {
  const router = useRouter();

  const scrollToSection = (id) => {
    const section = document.getElementById(id);

    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  return (
    <nav className="navbar">

      {/* LEFT SIDE */}
      <motion.div
        className="navbar-logo"
        initial={{ opacity: 0, x: -80 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{
          duration: 0.9,
          ease: "easeOut",
        }}
      >
        <motion.div
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
        >
          <Image
            src={logo}
            alt="White Dental Logo"
            width={95}
            height={95}
            className="logo-img"
            onClick={() => scrollToSection("home")}
          />
        </motion.div>

        <motion.h1
          className="logo-text"
          initial={{ x: -90, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{
            duration: 0.9,
            ease: "easeOut",
            delay: 0.25,
          }}
          onClick={() => scrollToSection("home")}
        >
          The White Dental & Aesthetics
        </motion.h1>
      </motion.div>

      {/* RIGHT SIDE */}
      <motion.div
        className="navbar-links"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.8,
          delay: 0.55,
          ease: "easeOut",
        }}
      >

        <motion.p
          whileHover={{ y: -2 }}
          onClick={() => scrollToSection("home")}
        >
          Home
        </motion.p>

        <motion.p
          whileHover={{ y: -2 }}
          onClick={() => scrollToSection("about")}
        >
          About Us
        </motion.p>

        <motion.p
          whileHover={{ y: -2 }}
          onClick={() => scrollToSection("services")}
        >
          Services
        </motion.p>

        <motion.p
          whileHover={{ y: -2 }}
          onClick={() => router.push("/contact")}
        >
          Contact
        </motion.p>

       <motion.a
  href="https://wa.me/923287150008"
  target="_blank"
  rel="noopener noreferrer"
  className="book-btn"
  whileHover={{
    y: -2,
    scale: 1.03,
  }}
  whileTap={{
    scale: 0.98,
  }}
>
  Book Your Visit
</motion.a>

      </motion.div>

    </nav>
  );
}

export default Navbar;