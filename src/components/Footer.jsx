import { ArrowUpRight, MessageCircle, Phone } from "lucide-react";

const serviceLinks = [
  "Home Vastu",
  "Commercial Vastu",
  "Plot and Land Vastu",
  "Astrology Consultation",
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-main">
        <div className="footer-about">
          <a className="brand footer-brand" href="#home">
            <span className="brand-mark" aria-hidden="true">ॐ</span>
            <span className="brand-copy">
              <strong>Sudharshana</strong>
              <small>Vastu Jhotishyalayam</small>
            </span>
          </a>
          <p>Thoughtful Vastu and astrology guidance for your home, workplace, and personal questions.</p>
        </div>
        <div className="footer-column">
          <h3>Explore</h3>
          <a href="#about">About us</a>
          <a href="#services">Our services</a>
          <a href="#solutions">Vastu solutions</a>
          <a href="#booking">Book a consultation</a>
        </div>
        <div className="footer-column">
          <h3>Services</h3>
          {serviceLinks.map((service) => <a href="#services" key={service}>{service}</a>)}
        </div>
        <div className="footer-column footer-contact">
          <h3>Get in touch</h3>
          <a href="tel:+919505370470"><Phone size={15} /> +91 9505370470</a>
          <a
            href={`https://wa.me/919505370470?text=${encodeURIComponent("Hello Sudharshana Vastu Jhotishyalayam, I would like to know about your consultation services.")}`}
            target="_blank"
            rel="noreferrer"
          >
            <MessageCircle size={15} /> WhatsApp us <ArrowUpRight size={14} />
          </a>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} Sudharshana Vastu Jhotishyalayam</span>
        <span>Guidance rooted in tradition, shared with care.</span>
      </div>
    </footer>
  );
}
