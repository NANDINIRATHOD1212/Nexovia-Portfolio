const reasons = [
  {
    title: "Business goals first",
    text: "We ask what the product needs to achieve before we recommend how to build it.",
  },
  {
    title: "Built around your needs",
    text: "You get the features your users need, not a template with your logo added.",
  },
  {
    title: "Clear communication",
    text: "You get regular updates, realistic timelines and direct access to the people doing the work.",
  },
  {
    title: "Sound engineering",
    text: "We choose well-supported technology and structure the code so it can grow with your business.",
  },
  {
    title: "Remote by design",
    text: "We are set up to work with businesses in India and abroad, with shared call times and written updates.",
  },
  {
    title: "Support after launch",
    text: "We can maintain, improve and extend your product once it is live.",
  },
];

export function Why() {
  return (
    <section id="why" className="band">
      <h2 data-reveal>A technology partner that explains its work.</h2>
      <ol>
        {reasons.map(({ title, text }) => (
          <li key={title} data-reveal>
            <h3>{title}</h3>
            <p>{text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
