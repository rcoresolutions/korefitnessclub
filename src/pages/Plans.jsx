import Seo from "../components/Seo";
import PageTransition from "../components/PageTransition";
import { PageHero, PlanCard } from "../components/Ui";
import { plans } from "../data";

export default function Plans() {
  return (
    <PageTransition variant="zoom">
      <Seo
        title="Membership Plans & Fees"
        description="Kore Fitness Club plans in Karachi: monthly gym membership Rs. 3000, admission Rs. 1500 and senior women's classes Rs. 1500 per month."
        path="/plans"
      />
      <PageHero eyebrow="Membership" title="Choose Your Plan" text="Flexible memberships designed to match your commitment and goals." />
      <section className="section">
        <div className="container grid grid-3">
          {plans.map((p) => (
            <PlanCard key={p.name} plan={p} />
          ))}
        </div>
      </section>
    </PageTransition>
  );
}
