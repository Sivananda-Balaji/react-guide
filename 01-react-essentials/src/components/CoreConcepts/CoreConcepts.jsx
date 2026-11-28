import { CORE_CONCEPTS } from "../../data";
import CoreConcept from "./CoreConcept";
import "./CoreConcepts.css";

const CoreConcepts = () => {
  return (
    <section id="core-concepts">
      <h2>Core Concepts!</h2>
      <ul>
        {CORE_CONCEPTS.map((item) => (
          <CoreConcept
            title={item.title}
            description={item.description}
            image={item.image}
            key={item.title}
          />
        ))}
      </ul>
    </section>
  );
};

export default CoreConcepts;
