import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BedDouble,
  Building2,
  Compass,
  CookingPot,
  DoorOpen,
  Flower2,
  House,
  Landmark,
  Map,
  MoonStar,
  MoveUpRight,
  Phone,
  Sparkles,
  Sun,
} from "lucide-react";
import Navbar from "./components/Navbar.jsx";
import ServiceCard from "./components/ServiceCard.jsx";
import ContactForm from "./components/ContactForm.jsx";
import WhatsAppButton from "./components/WhatsAppButton.jsx";
import Footer from "./components/Footer.jsx";

const services = [
  {
    icon: House,
    title: "Home Vastu Consultation",
    description: "Explore how the directions and layout of your home align with traditional Vastu principles.",
  },
  {
    icon: Compass,
    title: "Residential Vastu Problems",
    description: "Discuss layout concerns in your home and understand practical considerations for your space.",
  },
  {
    icon: Building2,
    title: "Commercial and Office Vastu",
    description: "Thoughtful guidance for offices, shops, and business environments, tailored to their use.",
  },
  {
    icon: Map,
    title: "Plot and Land Vastu",
    description: "Review plot orientation, shape, and surroundings before planning a new space.",
  },
  {
    icon: CookingPot,
    title: "Kitchen and Bedroom Vastu",
    description: "Consider the placement and arrangement of everyday rooms in your home.",
  },
  {
    icon: DoorOpen,
    title: "Main Entrance Vastu",
    description: "Understand your entrance direction and its relationship with the overall floor plan.",
  },
  {
    icon: Flower2,
    title: "Vastu Remedies and Suggestions",
    description: "Receive considered suggestions that take your existing space and circumstances into account.",
  },
  {
    icon: Sun,
    title: "Astrology Consultation",
    description: "Discuss your questions through a traditional astrology consultation.",
  },
  {
    icon: MoonStar,
    title: "Horoscope and Birth Chart",
    description: "Explore your horoscope or birth chart in a personal, question-led consultation.",
  },
];

const concerns = [
  {
    icon: DoorOpen,
    title: "Main entrance",
    description: "Direction, access, and the relationship between the entrance and your overall floor plan are common points to review.",
  },
  {
    icon: CookingPot,
    title: "Kitchen placement",
    description: "A kitchen's location and how it connects to other rooms can be considered within the home's broader layout.",
  },
  {
    icon: BedDouble,
    title: "Bedroom direction",
    description: "Room orientation, bed placement, comfort, and practical circulation can all be part of a bedroom review.",
  },
  {
    icon: Flower2,
    title: "Pooja room",
    description: "The place for prayer or reflection can be considered in relation to your home's layout and daily routines.",
  },
  {
    icon: Sparkles,
    title: "Bathroom and toilet",
    description: "Placement, ventilation, and how these spaces fit within the floor plan are worth discussing together.",
  },
  {
    icon: MoveUpRight,
    title: "Staircase placement",
    description: "The staircase position, direction of travel, and circulation through the home may inform a layout review.",
  },
  {
    icon: Map,
    title: "Plot shape and direction",
    description: "Orientation, boundaries, and plot shape can be reviewed as part of early planning for a new build.",
  },
  {
    icon: Building2,
    title: "Office and business layout",
    description: "Work areas, entrances, and movement through a commercial space can be considered for your needs.",
  },
];

function SectionHeading({ eyebrow, title, description, centered = false }) {
  return (
    <div className={`section-heading${centered ? " section-heading-center" : ""}`}>
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

function App() {
  return (
    <>
      <Navbar />
      <main>
        <section className="hero" id="home">
          <div className="hero-pattern" aria-hidden="true" />
          <div className="container hero-inner">
            <div className="hero-copy">
              <span className="hero-kicker"><span /> VASTU · ASTROLOGY · PERSONAL GUIDANCE</span>
              <h1>Bring harmony, peace &amp; positive energy into your home.</h1>
              <p>
                Thoughtful Vastu and astrology consultations to help you better understand
                your home, workplace, and personal questions.
              </p>
              <div className="hero-actions">
                <a className="button" href="#booking">
                  Book a consultation <ArrowUpRight size={17} aria-hidden="true" />
                </a>
                <a
                  className="button button-outline-light"
                  href={`https://wa.me/919505370470?text=${encodeURIComponent("Hello Sudharshana Vastu Jhotishyalayam, I would like to know about your Vastu consultation services.")}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  <span className="whatsapp-mini">◉</span> Contact on WhatsApp
                </a>
              </div>
              <a className="hero-phone" href="tel:+919505370470">
                <span className="phone-dot"><PhoneIcon /></span>
                <span><small>Speak with us</small><strong>9505370470</strong></span>
              </a>
              <div className="hero-note">
                <span className="note-line" />
                Traditional principles, considered for your unique space.
              </div>
            </div>
            <div className="hero-art" aria-label="Traditional home set in a peaceful Indian courtyard">
              <div className="hero-image-frame">
                <img
                  src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1100&q=85"
                  alt="Warm, welcoming home interior with natural materials"
                />
              </div>
              <div className="art-seal" aria-hidden="true">
                <span>ॐ</span>
                <small>SPACE<br />HARMONY</small>
              </div>
              <div className="art-caption">
                <Sparkles size={16} aria-hidden="true" />
                <span>Balance begins at home</span>
              </div>
              <div className="hero-orbit orbit-one" aria-hidden="true" />
              <div className="hero-orbit orbit-two" aria-hidden="true" />
            </div>
            <a className="scroll-cue" href="#services" aria-label="Scroll to services">
              <ArrowDown size={16} aria-hidden="true" />
            </a>
          </div>
        </section>

        <section className="intro-strip" aria-label="Our approach">
          <div className="container intro-strip-inner">
            <div><span className="intro-symbol">✳</span><strong>Rooted in tradition</strong><small>Classical Vastu principles</small></div>
            <span className="strip-divider" />
            <div><span className="intro-symbol">◌</span><strong>Personal to you</strong><small>Guidance for your space</small></div>
            <span className="strip-divider" />
            <div><span className="intro-symbol">⌂</span><strong>Clear and considered</strong><small>Practical conversations</small></div>
          </div>
        </section>

        <section className="section services-section" id="services">
          <div className="container">
            <SectionHeading
              eyebrow="How we can help"
              title="Guidance for the spaces and questions that matter."
              description="Every space is different. Choose a consultation to begin a conversation about yours."
              centered
            />
            <div className="services-grid">
              {services.map((service, index) => (
                <ServiceCard {...service} index={index + 1} key={service.title} />
              ))}
            </div>
          </div>
        </section>

        <section className="about-section section" id="about">
          <div className="container about-grid">
            <div className="about-visual">
              <img
                src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1100&q=85"
                alt="Peaceful sunlit home with natural textures and a calm atmosphere"
                loading="lazy"
              />
              <div className="about-image-note">
                <span className="note-icon"><Flower2 size={20} aria-hidden="true" /></span>
                <span><strong>A space that feels like yours</strong><small>Guidance shaped around your layout</small></span>
              </div>
            </div>
            <div className="about-copy" id="about-copy">
              <span className="eyebrow">About Sudharshana</span>
              <h2>Ancient principles.<br /><em>A personal conversation.</em></h2>
              <p>
                Sudharshana Vastu Jhotishyalayam offers Vastu and astrology consultations
                for people seeking a thoughtful perspective on their homes, plots, and workplaces.
              </p>
              <p>
                We listen to your questions, understand the space or situation you would like
                to discuss, and share guidance grounded in traditional Vastu principles—with
                care for the practical realities of your life.
              </p>
              <a className="text-link about-link" href="#booking">
                Tell us about your space <ArrowRight size={16} aria-hidden="true" />
              </a>
              <div className="about-stamp" aria-hidden="true"><span>ॐ</span><small>SHUBHAM<br />BHAVATU</small></div>
            </div>
          </div>
        </section>

        <section className="section solutions-section" id="solutions">
          <div className="container">
            <div className="solutions-intro">
              <SectionHeading
                eyebrow="A thoughtful starting point"
                title="Questions about your space?"
                description="These are common topics people bring to a Vastu consultation. General guidance is a starting point—your layout and circumstances matter."
              />
              <div className="compass-mark" aria-hidden="true"><Compass size={39} strokeWidth={1} /><span>N</span></div>
            </div>
            <div className="concerns-grid">
              {concerns.map(({ icon: Icon, title, description }, index) => (
                <article className="concern-card" key={title}>
                  <span className="concern-number">{String(index + 1).padStart(2, "0")}</span>
                  <span className="concern-icon"><Icon size={19} strokeWidth={1.7} aria-hidden="true" /></span>
                  <div><h3>{title}</h3><p>{description}</p></div>
                  <a href="#booking" aria-label={`Ask about ${title}`}><ArrowUpRight size={17} /></a>
                </article>
              ))}
            </div>
            <p className="solutions-disclaimer">
              Vastu guidance is offered for reflection and planning. It is not a guarantee of
              specific outcomes; every property and situation is unique.
            </p>
          </div>
        </section>

        <section className="booking-section section" id="contact">
          <div className="booking-pattern" aria-hidden="true" />
          <div className="container booking-grid">
            <div className="booking-copy" id="booking">
              <span className="eyebrow eyebrow-light">Sudharshana Vastu Jhotishyalayam · Start a conversation</span>
              <h2>Share what’s on your mind.</h2>
              <p>
                Tell us a little about your space or question. We’ll open WhatsApp with your
                details so you can send your enquiry directly.
              </p>
              <div className="booking-contact">
                <div className="contact-icon"><PhoneIcon /></div>
                <div><small>Call us directly</small><a href="tel:+919505370470">+91 9505370470</a></div>
              </div>
              <a
                className="button button-outline-light booking-whatsapp"
                href={`https://wa.me/919505370470?text=${encodeURIComponent("Hello Sudharshana Vastu Jhotishyalayam, I would like to know about your Vastu consultation services.")}`}
                target="_blank"
                rel="noreferrer"
              >
                <span className="whatsapp-mini">◉</span> Start a WhatsApp chat
              </a>
            </div>
            <ContactForm />
          </div>
        </section>

        <section className="contact-bar">
          <div className="container contact-bar-inner">
            <div className="contact-bar-copy">
              <span className="contact-bar-icon"><Landmark size={21} aria-hidden="true" /></span>
              <div><span className="eyebrow">Sudharshana Vastu Jhotishyalayam</span><h2>We’re here to hear your questions.</h2></div>
            </div>
            <div className="contact-bar-actions">
              <a className="button button-dark" href="tel:+919505370470"><PhoneIcon /> Call now</a>
              <a
                className="button button-light"
                href={`https://wa.me/919505370470?text=${encodeURIComponent("Hello Sudharshana Vastu Jhotishyalayam, I would like to know about your consultation services.")}`}
                target="_blank"
                rel="noreferrer"
              >
                <span className="whatsapp-mini">◉</span> WhatsApp
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}

function PhoneIcon() {
  return <Phone size={16} aria-hidden="true" />;
}

export default App;
