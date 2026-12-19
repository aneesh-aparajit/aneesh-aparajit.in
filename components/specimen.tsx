import { site } from "@/lib/site";
import { experience } from "@/lib/resume";

// The index opens with the name, a short readout of role and place, then the intro.
export function Specimen() {
  const place = experience[0]?.place;

  return (
    <section className="specimen" aria-labelledby="specimen-name">
      <h1 id="specimen-name" className="specimen-name">
        {site.name}
      </h1>

      <dl className="readout">
        <div>
          <dt>Role</dt>
          <dd>{site.role}</dd>
        </div>
        <div>
          <dt>At</dt>
          <dd>{place ? `${site.company}, ${place}` : site.company}</dd>
        </div>
      </dl>

      <p className="specimen-lede">{site.statement}</p>
    </section>
  );
}
