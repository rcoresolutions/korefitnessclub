import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Seo from "../components/Seo";
import PageTransition from "../components/PageTransition";
import { SectionHead, TrainerCard, PlanCard } from "../components/Ui";
import { stats, facilities, trainers, plans } from "../data";

export default function Home() {
  return (
    <PageTransition variant="rise">
      <Seo
        title="Female-Only Gym in Gulshan-e-Maymar, Karachi"
        description="Kore Fitness Club is a private, female-only gym in Karachi with a dedicated female trainer, modern equipment, group classes and affordable membership plans."
        path="/"
      />
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <span className="eyebrow">Female-Only Fitness Club</span>
            <h1>Build Your Strength. <br />Own Your Core.</h1>
            <p className="muted">
              A private, supportive gym designed for women. Train with certified coach, modern equipment and a community that lifts you up.
            </p>
            <div className="hero-actions">
              <Link to="/plans" className="btn btn-solid">View Plans <ArrowRight size={18} /></Link>
              <Link to="/contact" className="btn btn-outline">Book a Free Visit</Link>
            </div>
          </div>
          <div className="hero-image">
            <img src="/logo.jpeg" alt="Kore Fitness Club barbell and kettlebell emblem" width="520" height="480" />
          </div>
        </div>
      </section>

      <section className="stats">
        <div className="container stats-grid">
          {stats.map((s) => (
            <div key={s.label}>
              <s.icon size={26} />
              <strong>{s.value}</strong>
              <span>{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead eyebrow="Facilities" title="Everything You Need To Train" text="Premium spaces built around comfort, privacy and results." />
          <div className="grid grid-3">
            {facilities.map((f) => (
              <article className="card" key={f.title}>
                <div className="icon"><f.icon size={26} /></div>
                <h3>{f.title}</h3>
                <p className="muted">{f.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="container">
          <SectionHead eyebrow="Our Trainer" title="Coached By Mrs Tajammul" text="Your trainer guides you at every step." />
          <div className="grid grid-4">
            {trainers.map((t) => (
              <TrainerCard key={t.slug} trainer={t} />
            ))}
          </div>
          <div className="center">
            <Link to="/trainers" className="btn btn-outline">Meet Your Trainer</Link>
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="container center">
          <SectionHead eyebrow="Gallery" title="Life Inside Kore" text="Photos and videos of our studio, equipment and the space where we train." />
          <Link to="/gallery" className="btn btn-solid">Open Gallery <ArrowRight size={18} /></Link>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead eyebrow="Membership" title="Plans That Fit Your Goals" text="Simple pricing with no hidden charges." />
          <div className="grid grid-3">
            {plans.map((p) => (
              <PlanCard key={p.name} plan={p} />
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
