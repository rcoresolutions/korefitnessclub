import { Target, Eye, Heart, Check } from "lucide-react";
import Seo from "../components/Seo";
import PageTransition from "../components/PageTransition";
import { PageHero, SectionHead } from "../components/Ui";
import { brand } from "../data";

const pillars = [
  { icon: Target, title: "Our Mission", text: "To give every woman a safe, welcoming and motivating place to build strength, confidence and a healthier lifestyle." },
  { icon: Eye, title: "Our Vision", text: "To become the most trusted women-only fitness community, where every member feels empowered to reach her full potential." },
  { icon: Heart, title: "Our Values", text: "Respect, privacy, consistency and community. We celebrate every milestone, big or small." }
];

export default function About() {
  return (
    <PageTransition variant="left">
      <Seo
        title="About Us - Women-Only Gym in Karachi"
        description="About Kore Fitness Club, a female-only gym in Karachi founded by Mrs Tajammul to help women build strength, confidence and a healthier lifestyle."
        path="/about"
      />
      <PageHero
        eyebrow="About Us"
        title="A Gym Built By Women, For Women"
        text={`Kore Fitness Club was founded by ${brand.founder} to create a space where women train without hesitation or judgement.`}
      />

      <section className="section">
        <div className="container grid grid-3">
          {pillars.map((p) => (
            <article className="card" key={p.title}>
              <div className="icon"><p.icon size={26} /></div>
              <h3>{p.title}</h3>
              <p className="muted">{p.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section alt">
        <div className="container split">
          <div>
            <SectionHead eyebrow="Female Only" title="A Private And Comfortable Environment" />
            <p className="muted">
              Kore Fitness Club is exclusively for women. From members to trainer to staff, everyone here is female, so you can focus on your goals in complete comfort.
            </p>
          </div>
          <ul className="check-list">
            <li><Check size={18} /> 100% women-only members and staff</li>
            <li><Check size={18} /> Private and secure premises</li>
            <li><Check size={18} /> Dedicated female trainer</li>
            <li><Check size={18} /> Supportive and judgement-free community</li>
          </ul>
        </div>
      </section>
    </PageTransition>
  );
}
