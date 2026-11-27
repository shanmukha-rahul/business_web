import { useState } from "react";
import { ArrowUpRight, MessageCircle } from "lucide-react";

const WHATSAPP_NUMBER = "919505370470";

const consultationTypes = [
  "Home Vastu Consultation",
  "Residential Vastu Problems",
  "Commercial and Office Vastu",
  "Plot and Land Vastu",
  "Kitchen and Bedroom Vastu",
  "Main Entrance Vastu",
  "Vastu Remedies and Suggestions",
  "Astrology Consultation",
  "Horoscope and Birth Chart Consultation",
  "Other enquiry",
];

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const details = [
      "Hello Sudharshana Vastu Jhotishyalayam, I would like to enquire about a consultation.",
      "",
      `Name: ${formData.get("name")}`,
      `Mobile: ${formData.get("mobile")}`,
      `City: ${formData.get("city")}`,
      `Consultation type: ${formData.get("consultationType")}`,
      `Message: ${formData.get("message") || "Not provided"}`,
    ].join("\n");

    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(details)}`,
      "_blank",
      "noopener,noreferrer",
    );
    setSubmitted(true);
    event.currentTarget.reset();
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="form-heading">
        <span className="eyebrow">Start a conversation</span>
        <h3>Tell us what you need guidance with.</h3>
        <p>Share a few details. Your enquiry will open as a ready-to-send WhatsApp message.</p>
      </div>
      <div className="form-grid">
        <label>
          Your name
          <input name="name" type="text" autoComplete="name" placeholder="Enter your name" required />
        </label>
        <label>
          Mobile number
          <input
            name="mobile"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            pattern="[0-9]{10}"
            placeholder="10-digit mobile number"
            title="Enter a 10-digit mobile number"
            required
          />
        </label>
        <label>
          City
          <input name="city" type="text" autoComplete="address-level2" placeholder="Your city" required />
        </label>
        <label>
          Consultation type
          <select name="consultationType" defaultValue="" required>
            <option value="" disabled>Select a service</option>
            {consultationTypes.map((type) => <option value={type} key={type}>{type}</option>)}
          </select>
        </label>
        <label className="form-wide">
          How can we help?
          <textarea
            name="message"
            rows="4"
            placeholder="Briefly describe your home, workplace, or astrology enquiry"
          />
        </label>
      </div>
      <button className="button form-submit" type="submit">
        <MessageCircle size={17} aria-hidden="true" />
        Send enquiry on WhatsApp
        <ArrowUpRight size={16} aria-hidden="true" />
      </button>
      {submitted && (
        <p className="form-feedback" role="status">
          Your enquiry is ready in WhatsApp. Send the message there to complete your request.
        </p>
      )}
      <p className="form-note">Your details are used only to prepare this enquiry message.</p>
    </form>
  );
}
