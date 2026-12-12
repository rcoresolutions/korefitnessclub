import { Link } from "react-router-dom";
import Seo from "../components/Seo";
import PageTransition from "../components/PageTransition";

export default function NotFound() {
  return (
    <PageTransition variant="fade">
      <Seo title="Page Not Found" description="The page you are looking for does not exist." path="/404" noindex />
      <section className="page-hero center">
        <div className="container">
          <h1>404</h1>
          <p className="muted">This page does not exist.</p>
          <Link to="/" className="btn btn-solid">Back Home</Link>
        </div>
      </section>
    </PageTransition>
  );
}
