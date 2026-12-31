import SectionHeading from '../components/SectionHeading';

const focusAreas = [
  {
    title: 'Software & IT',
    description: 'Web application development, frontend and full-stack engineering, and IT solutions.'
  },
  {
    title: 'Analytics & MIS',
    description: 'Data analysis, visualization, MIS reporting, and business insights.'
  },
  {
    title: 'ERP & Operations',
    description: 'ERP implementation, business process management, and operational workflows.'
  },
  {
    title: 'Opportunities',
    description: 'Open to full-time roles across India, especially Delhi NCR, Noida, Gurugram, Dehradun, and remote positions.'
  }
];

export default function Focus() {
  return <section className="section-shell content-section focus-section" id="focus">
    <SectionHeading eyebrow="AREAS OF INTEREST" title={<>Where technology<br /><span>meets operations.</span></>} description="The domains and opportunities I’m interested in exploring." number="03" />
    <div className="focus-grid reveal">
      {focusAreas.map((area, index) => <article className="focus-card" key={area.title}>
        <span className="focus-index">0{index + 1}</span>
        <h3>{area.title}</h3>
        <p>{area.description}</p>
      </article>)}
    </div>
  </section>;
}
