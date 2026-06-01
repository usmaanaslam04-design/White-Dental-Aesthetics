import { Mail } from "lucide-react";
import {
  FaFacebook,
  FaInstagram,
  FaLinkedin,
  FaXTwitter,
} from "react-icons/fa6";

function TopBanner() {
  return (
    <div className="top-banner">

      {/* Left side */}
      <div className="left-section">
        <p className="appointment-text">
          Book your appointment today — WhatsApp or by Call: +92 328 7150008
        </p>
      </div>

      {/* Right side */}
      <div className="right-section">
        <a
          href="https://www.facebook.com/share/18p9DMqTeF/"
          className="social-icon"
        >
          <FaFacebook />
        </a>

        <a
          href="https://www.instagram.com/the.white.dental.clinic?igsh=MXMyenl6NnVjbjdvMQ=="
          className="social-icon"
        >
          <FaInstagram />
        </a>

      
      </div>

    </div>
  );
}

export default TopBanner;