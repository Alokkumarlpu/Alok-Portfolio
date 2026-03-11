import "./styles/Career.css";

type TimelineEntry = {
  title: string;
  subtitle: string;
  year: string;
  description: string;
};

const timelineSections: { key: string; title: string; items: TimelineEntry[] }[] = [
  {
    key: "experience",
    title: "Experience",
    items: [
      {
        title: "Web Development Intern",
        subtitle: "Vanillakart",
        year: "2025",
        description:
          "Built and maintained responsive web applications using the MERN stack. Implemented REST APIs and dynamic UI components, managed authentication and database operations, improved performance, and collaborated with designers and developers to deliver scalable mobile-friendly solutions.",
      },
    ],
  },
  {
    key: "education",
    title: "Education",
    items: [
      {
        title: "Lovely Professional University",
        subtitle: "B.Tech - Computer Science and Engineering",
        year: "2023",
        description: "Aug 2023 - Present | CGPA: 7.06",
      },
      {
        title: "P.L.S College Patna",
        subtitle: "Intermediate (PCM)",
        year: "2022",
        description: "2022 - 2023 | Percentage: 64%",
      },
      {
        title: "Bal Vidya Niketan Patna",
        subtitle: "Matriculation",
        year: "2020",
        description: "2020 - 2021 | Percentage: 69%",
      },
    ],
  },
  {
    key: "certifications",
    title: "Certifications",
    items: [
      {
        title: "Generative AI Mastermind",
        subtitle: "OutSkill",
        year: "2025",
        description: "Completed in Nov 2025.",
      },
      {
        title: "Cloud Computing",
        subtitle: "NPTEL",
        year: "2025",
        description: "Completed in Oct 2025.",
      },
      {
        title: "Google Adversarial Nibbler Project",
        subtitle: "LPU",
        year: "2024",
        description: "Completed in Nov 2024.",
      },
    ],
  },
  {
    key: "achievements",
    title: "Achievements",
    items: [
      {
        title: "Finalist (Top 10 Teams)",
        subtitle: "HackSmart: Code India Forward",
        year: "2025",
        description:
          "Developed a multilingual voice assistant using LLAMA LLM with real-time speech processing and API integration.",
      },
      {
        title: "Python Coder Badge",
        subtitle: "Kaggle",
        year: "2025",
        description: "Recognized for consistent Python problem-solving performance.",
      },
    ],
  },
];

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          Experience <span>&</span>
          <br /> credentials
        </h2>
        <div className="career-info">
          {timelineSections.map((section) => (
            <section
              key={section.key}
              className={`timeline-section ${section.key}`}
            >
              <h3 className="career-group-title">{section.title}</h3>
              <div className="timeline">
                {section.items.map((item) => (
                  <article
                    className="timeline-item career-info-box"
                    key={`${section.key}-${item.title}`}
                  >
                    <div className="timeline-left career-info-in">
                      <div className="career-role">
                        <h4>{item.title}</h4>
                        <h5>{item.subtitle}</h5>
                      </div>
                    </div>

                    <div className="timeline-middle">
                      <span className="timeline-year">{item.year}</span>
                      <div className="timeline-line career-timeline">
                        <span className="timeline-end-dot career-dot"></span>
                      </div>
                    </div>

                    <div className="timeline-right">
                      <p>{item.description}</p>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Career;
