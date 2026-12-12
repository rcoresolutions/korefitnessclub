import { Link } from "react-router-dom";
import { Check, ArrowRight } from "lucide-react";

export function SectionHead({ eyebrow, title, text }) {
  return (
    <div className="section-head">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {text && <p className="muted">{text}</p>}
    </div>
  );
}

export function PageHero({ eyebrow, title, text }) {
  return (
    <section className="page-hero">
      <div className="container">
        <span className="eyebrow">{eyebrow}</span>
        <h1>{title}</h1>
        <p className="muted">{text}</p>
      </div>
    </section>
  );
}

export function TrainerCard({ trainer }) {
  const initials = trainer.name.split(" ").map((n) => n[0]).join("");
  return (
    <article className="card trainer-card">
      <div className="avatar" aria-hidden="true">{initials}</div>
      <h3>{trainer.name}</h3>
      <p className="role">{trainer.role}</p>
      {trainer.experience && <p className="muted">{trainer.experience} experience</p>}
      <Link to={`/trainers/${trainer.slug}`} className="btn btn-outline">View Profile <ArrowRight size={16} /></Link>
    </article>
  );
}

export function PlanCard({ plan }) {
  return (
    <article className={plan.featured ? "card plan-card featured" : "card plan-card"}>
      {plan.featured && <span className="badge">Most Popular</span>}
      <h3>{plan.name}</h3>
      <p className="price">{plan.price}<small>{plan.period}</small></p>
      <ul>
        {plan.features.map((f) => (
          <li key={f}><Check size={16} /> {f}</li>
        ))}
      </ul>
      <Link to="/contact" className={plan.featured ? "btn btn-solid" : "btn btn-outline"}>Join Now</Link>
    </article>
  );
}
