import Seo from "../components/Seo";
import PageTransition from "../components/PageTransition";
import { PageHero, TrainerCard } from "../components/Ui";
import { trainers } from "../data";

export default function Trainers() {
  return (
    <PageTransition variant="right">
      <Seo
        title="Our Female Trainer"
        description="Meet Mrs Tajammul, founder and head trainer at Kore Fitness Club, a female-only gym in Karachi offering strength and functional fitness coaching."
        path="/trainers"
      />
      <PageHero eyebrow="Our Team" title="Meet Your Trainer" text="Passionate about helping every woman succeed." />
      <section className="section">
        <div className="container grid grid-4">
          {trainers.map((t) => (
            <TrainerCard key={t.slug} trainer={t} />
          ))}
        </div>
      </section>
    </PageTransition>
  );
}
