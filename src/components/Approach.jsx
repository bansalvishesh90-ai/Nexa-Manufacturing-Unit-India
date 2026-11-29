import styles from './Approach.module.css';

export default function Approach({ heading, steps }) {
  return (
    <section id="approach" className={`container ${styles.section}`} aria-labelledby="approach-heading">
      <h2 id="approach-heading" className="sectionHeading">
        {heading}
      </h2>
      <ol className={styles.steps}>
        {steps.map((step, index) => (
          <li key={step.title} className={styles.step}>
            <span className={styles.number} aria-hidden="true">
              {index + 1}
            </span>
            <div>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
