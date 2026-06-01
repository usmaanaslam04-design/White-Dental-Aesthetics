"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";

import Footer from "@/Components/Footer";
import styles from "./contact.module.css";

const GOOGLE_MAPS_URL =
  "https://www.google.com/maps/place/The+White+Dental+and+Aesthetic+Clinic/@32.5022707,74.5043749,16z/data=!4m9!1m2!2m1!1sShop+no+3+China+Chowk+Kashmir+Road+opposite+Punjab+College+near+Passport+Office+Zeeshan+Colony+Sialkot+51380!3m5!1s0x391ee9c5ff171c23:0xed2c3ca8eaf9c084!8m2!3d32.5019302!4d74.499101!16s%2Fg%2F11z4qs5n65?entry=ttu&g_ep=EgoyMDI2MDUyNy4wIKXMDSoASAFQAw%3D%3D";

function ContactPage() {
  const router = useRouter();

  useEffect(() => {
    let map;

    async function loadMap() {
      const L = await import("leaflet");
      await import("leaflet/dist/leaflet.css");

      const container = document.getElementById("contact-map");

      if (!container || container._leaflet_id) return;

      map = L.map("contact-map").setView([32.502352135382374, 74.49913922813232], 16);

      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: "© OpenStreetMap",
      }).addTo(map);

      const customIcon = L.icon({
        iconUrl: "https://cdn-icons-png.flaticon.com/512/684/684908.png",
        iconSize: [40, 40],
        iconAnchor: [20, 40],
        popupAnchor: [0, -40],
      });

      const marker = L.marker(
        [32.502352135382374, 74.49913922813232],
        { icon: customIcon }
      ).addTo(map);

      marker.bindPopup(
        `<div style="text-align:center; font-family: Poppins, sans-serif;">
          <strong style="color:#184B73;">White Dental & Aesthetics</strong><br/>
          <span style="font-size:12px; color:#555;">
            Shop no 3, China Chowk, Kashmir Road,<br/>
            Sialkot, 51380
          </span><br/>
          <a href="${GOOGLE_MAPS_URL}" target="_blank" rel="noopener noreferrer"
            style="color:#3BA6FF; font-size:13px; margin-top:6px; display:inline-block;">
            Open in Google Maps ↗
          </a>
        </div>`
      ).openPopup();

      marker.on("click", () => {
        window.open(GOOGLE_MAPS_URL, "_blank");
      });
    }

    loadMap();

    return () => {
      if (map) {
        map.remove();
      }
    };
  }, []);

  return (
    <>
      <main className={styles.contactPage}>
        <section className={styles.contactHero}>

          <motion.div
            className={styles.contactContent}
            initial={{ opacity: 0, x: -60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            <motion.button
              className={styles.backBtn}
              onClick={() => router.push("/")}
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.97 }}
            >
              ← Back to Home
            </motion.button>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            >
              Contact Us
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
            >
              Visit White Dental & Aesthetics for professional dental care in a
              comfortable and welcoming environment.
            </motion.p>

            <motion.div
              className={styles.contactInfo}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.4 }}
            >
              <h3>Address</h3>
              <p>
                Shop no 3, China Chowk, Kashmir Road, opposite Punjab College,
                near Passport Office, Zeeshan Colony, Sialkot, 51380
              </p>

              <h3>Phone</h3>
              <p>+92 328 7150008</p>
            </motion.div>
          </motion.div>

          <motion.div
            className={styles.mapBox}
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
          >
            <div id="contact-map" className={styles.map}></div>
          </motion.div>

        </section>
      </main>

      <Footer />
    </>
  );
}

export default ContactPage;