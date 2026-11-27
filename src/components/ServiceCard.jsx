import { ArrowUpRight } from "lucide-react";

export default function ServiceCard({ icon: Icon, title, description, index }) {
  return (
    <article className="service-card">
      <div className="service-card-top">
        <span className="service-icon"><Icon size={22} strokeWidth={1.7} aria-hidden="true" /></span>
        <span className="service-index">{String(index).padStart(2, "0")}</span>
      </div>
      <h3>{title}</h3>
      <p>{description}</p>
      <a className="text-link" href="#booking">
        Enquire about this <ArrowUpRight size={15} aria-hidden="true" />
      </a>
    </article>
  );
}
