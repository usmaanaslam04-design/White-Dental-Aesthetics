"use client";

import { motion } from "framer-motion";
import "./CustomerReviews.css";

function CustomerReviews() {
  return (
    <section id="reviews" className="reviews-section">
      <div className="reviews-container">
        <motion.h2
          className="reviews-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          Our Happy Customers
        </motion.h2>

        <div className="reviews-grid">
          {[
            {
              stars: "★★★★★",
              p: "I had a root canal treatment and the whole procedure was very comfortable. The doctor explained everything clearly.",
              name: "Ahmed Khan",
            },
            {
              stars: "★★★★★",
              p: "My scaling and polishing results were amazing. The clinic environment was clean, calm, and professional.",
              name: "Ayesha Malik",
            },
            {
              stars: "★★★★★",
              p: "I visited for braces consultation and felt very satisfied with the guidance and treatment plan.",
              name: "Ali Haider",
            },
            {
              stars: "★★★★★",
              p: "My smile makeover experience was excellent. The team was caring, gentle, and very professional.",
              name: "Fatima Noor",
            },
          ].map((review, index) => (
            <motion.div
              key={index}
              className="review-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: "easeOut", delay: index * 0.1 }}
            >
              <div className="review-stars">{review.stars}</div>
              <p>{review.p}</p>
              <h3>{review.name}</h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default CustomerReviews;