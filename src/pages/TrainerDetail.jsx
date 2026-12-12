import { Link, Navigate, useParams } from "react-router-dom";
import { Check, MessageCircle } from "lucide-react";
import Seo from "../components/Seo";
import PageTransition from "../components/PageTransition";
import { trainers, brand } from "../data";

export default function TrainerDetail() {
  const { slug } = useParams();
  const trainer = trainers.find((t) => t.slug === slug);

  if (!trainer) return <Navigate to="/trainers" replace />;

  const initials = trainer.name.split(" ").map((n) => n[0]).join("");
  const message = encodeURIComponent(`Hi, I would like to book a session with ${trainer.name}.`);

  return (
    <PageTransition variant="rise">
      <Seo
        title={`${trainer.name} - ${trainer.role}`}
        description={`${trainer.name} is the ${trainer.role} at Kore Fitness Club. ${trainer.bio}`}
        path={`/trainers/${trainer.slug}`}
      />
      <section className="page-hero">
        <div className="container trainer-hero">
          <div className="avatar large" aria-hidden="true">{initials}</div>
          <div>
            <span className="eyebrow">{trainer.role}</span>
            <h1>{trainer.name}</h1>
            {trainer.experience && <p className="muted">{trainer.experience} of experience</p>}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container detail-grid">
          <div>
            <h2>About {trainer.name.split(" ")[0]}</h2>
            <p className="muted">{trainer.bio}</p>
            <h3>Specialties</h3>
            <div className="tags">
              {trainer.specialties.map((s) => (
                <span key={s} className="tag">{s}</span>
              ))}
            </div>
            {trainer.certifications?.length > 0 && (
              <>
                <h3>Certifications</h3>
                <ul className="check-list">
                  {trainer.certifications.map((c) => (
                    <li key={c}><Check size={18} /> {c}</li>
                  ))}
                </ul>
              </>
            )}
          </div>
          <aside className="card">
            <h3>Availability</h3>
            <p className="muted">{trainer.schedule}</p>
            <a className="btn btn-solid" href={`https://wa.me/${brand.whatsapp}?text=${message}`} target="_blank" rel="noopener noreferrer">
              <MessageCircle size={18} /> Book On WhatsApp
            </a>
            <Link to="/trainers" className="btn btn-outline">Back To Trainer</Link>
          </aside>
        </div>
      </section>
    </PageTransition>
  );
}
