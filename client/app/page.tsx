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
            Study by
            <br />
            <em>semester.</em>
          </h1>
          <p>
            Find your subject, review your notes and practise with past GEHU
            exam papers.
          </p>
          <a href="/courses" className="cta">
            Browse library <ArrowRight />
          </a>
        </div>
      </header>
      <main>
        <Reveal>
          <h2>Choose your programme.</h2>
        </Reveal>
        <Catalog />
        <a className="browse-all" href="/courses">
          Search all subjects <ArrowRight />
        </a>
        <Guide />
      </main>
    </Frame>
  );
}
