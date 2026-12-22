import { Frame, Catalog } from "@/components/Study";
export default function Courses() {
  return (
    <Frame>
      <main>
        <h2>
          Course <em>library.</em>
        </h2>
        <p>
          Choose a subject or follow the cloud path from capacity planning to
          deployment.
        </p>
        <Catalog animated searchable />
        <p>
          <a href="https://doi.org/10.24432/C56C76">
            Iris · R. Fisher · UCI Machine Learning Repository · CC BY 4.0 ↗
          </a>
        </p>
      </main>
    </Frame>
  );
}
