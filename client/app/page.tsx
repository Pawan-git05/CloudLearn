import Guide from "@/components/Guide";
import Sky from "@/components/Sky";
import { Frame, Catalog, Reveal } from "@/components/Study";
import { ArrowRight } from "lucide-react";
export default function Home() {
  return (
    <Frame home>
      <header>
        <Sky />
        <div>
          <h1>
            Learn by
            <br />
            <em>building.</em>
          </h1>
          <p>
            Learn cloud computing, build on AWS and plan your first deployment
            with guided exercises.
          </p>
          <a href="/courses" className="cta">
            Explore courses <ArrowRight />
          </a>
        </div>
      </header>
      <main>
        <Reveal>
          <h2>Your cloud learning path.</h2>
        </Reveal>
        <Catalog animated featured />
        <a className="browse-all" href="/courses">
          Browse all courses <ArrowRight />
        </a>
        <Guide />
      </main>
    </Frame>
  );
}
