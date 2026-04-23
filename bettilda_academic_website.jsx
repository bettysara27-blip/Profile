export default function BettildaAcademicWebsite() {
  const researchInterests = [
    "Data Science and Machine Learning",
    "Natural Language Processing",
    "Large Language Models",
    "Speech Recognition for Low-Resource Languages",
    "Healthcare Analytics and Digital Health",
    "Research and Technical Writing",
  ];

  const education = [
    {
      year: "2026",
      degree: "M.Tech in Data Science",
      institution: "Rajagiri School of Engineering & Technology (RSET)",
      score: "CGPA: 9.6 (Pursuing)",
    },
    {
      year: "2020",
      degree: "PGC in Healthcare Management",
      institution: "IIM Calcutta",
      score: "Completed",
    },
    {
      year: "2015",
      degree: "B.Tech in Electrical and Electronics Engineering",
      institution: "Rajagiri School of Engineering & Technology (RSET)",
      score: "CGPA: 8.2",
    },
    {
      year: "2009 / 2011",
      degree: "Class X and Class XII",
      institution: "Toc H Public School (CBSE)",
      score: "92% / 88%",
    },
  ];

  const projects = [
    {
      title: "Fine Tuning Whisper ASR Model in Malayalam: A Strategic Framework",
      period: "2025–2026",
      type: "M.Tech Dissertation",
      description:
        "Research-focused work on adapting Whisper for Malayalam automatic speech recognition, with emphasis on low-resource language modeling, fine-tuning strategy, and academic evaluation.",
    },
    {
      title: "IHRS – Intelligent Health Recommendation System",
      period: "2025",
      type: "M.Tech Mini Project",
      description:
        "A Flask-based intelligent health recommendation system integrating machine learning for personalized healthcare support and decision assistance.",
    },
    {
      title: "Personalized Medicine Recommendation System",
      period: "M.Tech Coursework",
      type: "Data Science Project",
      description:
        "Applied data science techniques to build recommendation logic for healthcare contexts with focus on personalization and clinical utility.",
    },
    {
      title: "Sentiment Analysis of Movie Reviews",
      period: "M.Tech Coursework",
      type: "NLP Project",
      description:
        "Natural language processing project involving text classification, feature engineering, and sentiment interpretation.",
    },
    {
      title: "Application of SVC in Healthcare Diagnosis",
      period: "M.Tech Coursework",
      type: "Machine Learning Project",
      description:
        "Explored support vector classification for healthcare diagnosis problems with emphasis on predictive modeling and evaluation.",
    },
    {
      title: "Study on Asset Utilization and Technical Capability of Philips ICCA in ICU",
      period: "2020",
      type: "Internship Project – Aster Medcity",
      description:
        "Analytical study focused on healthcare operations, ICU technology utilization, and process improvement in clinical environments.",
    },
  ];

  const experience = [
    {
      role: "Operations In-charge – Globus Wing",
      org: "Rajagiri Hospital",
      period: "Jan 2021 – Oct 2021",
      points: [
        "Managed end-to-end operations of the Globus Wing for VIP and international patients, from admission to discharge.",
        "Analyzed process flow and introduced mechanisms for process improvement, planned discharge, and turnaround-time reduction.",
        "Coordinated across admissions, ER, ICU, insurance, nursing, pharmacy, food services, and maintenance to improve service delivery.",
      ],
    },
    {
      role: "Care Coordinator",
      org: "Caremark Care Services Pvt. Ltd.",
      period: "Aug 2017 – Mar 2019",
      points: [
        "Used data analysis to identify patient need patterns and enable targeted intervention strategies.",
        "Developed customized care plans through collaboration with hospital staff, families, and community partners.",
        "Improved staff retention by designing incentive schemes and holiday benefits through people-centered operational strategies.",
      ],
    },
    {
      role: "Junior Software Engineer",
      org: "Geojit Technologies",
      period: "Jul 2016 – Aug 2018",
      points: [
        "Contributed to application revamping, UI development, and optimization of trading applications.",
        "Built applications for banking and securities clients using frontend, backend, and database technologies.",
        "Conducted training sessions in Angular, Angular4, and SQL Server for intern trainees.",
      ],
    },
    {
      role: "Programmer Analyst Trainee",
      org: "Cognizant",
      period: "Jan 2016 – Jul 2016",
      points: [
        "Developed foundational skills in SQL querying, data warehousing, communication, and professional training.",
      ],
    },
  ];

  const achievements = [
    "Among the top 5 in the honors list during the 3rd and 4th semesters in college.",
    "Secured second prize in 'Extundo Prodigo' at Excel 2013, a national-level techno-managerial symposium at MEC.",
    "Received a cash prize for first position in the RSET Econ Club essay writing competition conducted by BPCL Kochi Refinery.",
    "Awarded Best Musical Performer (2009–2010) and Overall Literary Champion (2010–2011).",
  ];

  const extracurricular = [
    "Member of JBS BaroC, one of the oldest and most active music clubs at IIM Calcutta.",
    "Member of the choir group 'Humming Birds', invited to the United Kingdom for the 90th anniversary celebration of Toc H.",
    "Award winner in light music, essay writing, national anthem, and Hindustani music competitions.",
    "Participant in the Energy Auditing Workshop K.I.T.E.S 2013 conducted by IEEE, GEC Thrissur.",
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-stone-100 text-slate-800">
      <header className="relative overflow-hidden border-b border-slate-200 bg-white/80 backdrop-blur">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(99,102,241,0.10),transparent_30%),radial-gradient(circle_at_left,rgba(20,184,166,0.10),transparent_28%)]" />
        <div className="relative mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-24">
          <div className="grid gap-10 lg:grid-cols-[1.3fr_0.7fr] lg:items-center">
            <div>
              <p className="mb-4 inline-block rounded-full border border-slate-300 bg-white px-4 py-1 text-sm tracking-wide text-slate-600 shadow-sm">
                Academic Portfolio
              </p>
              <h1 className="text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
                Bettilda Sara Santhosh
              </h1>
              <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-600">
                M.Tech Data Science candidate with interdisciplinary experience spanning data science,
                machine learning, healthcare operations, and software development. Her academic and
                professional work reflects a strong interest in applying intelligent systems to
                healthcare, language technologies, and impactful real-world problem solving.
              </p>
              <div className="mt-8 flex flex-wrap gap-3 text-sm text-slate-700">
                <span className="rounded-full bg-slate-900 px-4 py-2 text-white shadow">Kochi, India</span>
                <span className="rounded-full border border-slate-300 bg-white px-4 py-2 shadow-sm">Data Science & ML</span>
                <span className="rounded-full border border-slate-300 bg-white px-4 py-2 shadow-sm">NLP & LLM</span>
                <span className="rounded-full border border-slate-300 bg-white px-4 py-2 shadow-sm">Healthcare Analytics</span>
              </div>
            </div>

            <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-[0_20px_60px_rgba(15,23,42,0.08)]">
              <h2 className="text-lg font-semibold text-slate-900">Contact</h2>
              <div className="mt-5 space-y-4 text-sm leading-6 text-slate-600">
                <div>
                  <p className="font-medium text-slate-900">Email</p>
                  <p>bettysara27@gmail.com</p>
                </div>
                <div>
                  <p className="font-medium text-slate-900">Phone</p>
                  <p>+91 96330 87720</p>
                </div>
                <div>
                  <p className="font-medium text-slate-900">LinkedIn</p>
                  <a
                    href="https://www.linkedin.com/in/bettilda-sara-santhosh"
                    className="text-indigo-700 underline underline-offset-4"
                  >
                    linkedin.com/in/bettilda-sara-santhosh
                  </a>
                </div>
                <div>
                  <p className="font-medium text-slate-900">Languages</p>
                  <p>English, Hindi, Malayalam</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-6 py-14 lg:px-10">
        <section className="grid gap-6 lg:grid-cols-3">
          <div className="rounded-[1.75rem] border border-slate-200 bg-white p-8 shadow-sm lg:col-span-2">
            <h2 className="text-2xl font-semibold text-slate-900">Profile</h2>
            <p className="mt-4 text-[15px] leading-8 text-slate-600">
              Bettilda Sara Santhosh brings together academic training in data science with practical
              experience in healthcare operations and software engineering. Her work is centered on
              building meaningful, research-oriented technology solutions, particularly in domains such
              as low-resource language processing, machine learning for healthcare, and human-centered
              intelligent systems. With a foundation in engineering and management, she bridges
              analytical rigor with real-world implementation.
            </p>
          </div>

          <div className="rounded-[1.75rem] border border-slate-200 bg-slate-900 p-8 text-slate-100 shadow-sm">
            <h2 className="text-2xl font-semibold">Research Interests</h2>
            <div className="mt-5 flex flex-wrap gap-2">
              {researchInterests.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-white/20 bg-white/10 px-3 py-2 text-sm"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </section>

        <section className="mt-8 rounded-[1.75rem] border border-slate-200 bg-white p-8 shadow-sm">
          <div className="flex items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl font-semibold text-slate-900">Education</h2>
              <p className="mt-2 text-sm text-slate-500">
                Academic progression across engineering, healthcare management, and data science.
              </p>
            </div>
          </div>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {education.map((item) => (
              <div key={item.degree} className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
                <p className="text-sm font-medium text-indigo-700">{item.year}</p>
                <h3 className="mt-2 text-lg font-semibold text-slate-900">{item.degree}</h3>
                <p className="mt-1 text-sm text-slate-600">{item.institution}</p>
                <p className="mt-3 text-sm text-slate-500">{item.score}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-8 grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="rounded-[1.75rem] border border-slate-200 bg-white p-8 shadow-sm">
            <h2 className="text-2xl font-semibold text-slate-900">Academic Projects</h2>
            <div className="mt-6 space-y-5">
              {projects.map((project) => (
                <div key={project.title} className="rounded-2xl border border-slate-200 p-5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-700">
                      {project.type}
                    </span>
                    <span className="text-xs text-slate-500">{project.period}</span>
                  </div>
                  <h3 className="mt-3 text-lg font-semibold text-slate-900">{project.title}</h3>
                  <p className="mt-2 text-sm leading-7 text-slate-600">{project.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[1.75rem] border border-slate-200 bg-white p-8 shadow-sm">
            <h2 className="text-2xl font-semibold text-slate-900">Professional Experience</h2>
            <div className="mt-6 space-y-6">
              {experience.map((job) => (
                <div key={`${job.role}-${job.org}`} className="relative pl-6">
                  <div className="absolute left-0 top-2 h-3 w-3 rounded-full bg-teal-600" />
                  <div className="rounded-2xl border border-slate-200 p-5">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <h3 className="text-lg font-semibold text-slate-900">{job.role}</h3>
                        <p className="text-sm text-slate-600">{job.org}</p>
                      </div>
                      <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs text-slate-500">
                        {job.period}
                      </span>
                    </div>
                    <ul className="mt-4 space-y-2 text-sm leading-7 text-slate-600">
                      {job.points.map((point) => (
                        <li key={point} className="flex gap-3">
                          <span className="mt-2 h-1.5 w-1.5 rounded-full bg-slate-400" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mt-8 grid gap-8 lg:grid-cols-2">
          <div className="rounded-[1.75rem] border border-slate-200 bg-white p-8 shadow-sm">
            <h2 className="text-2xl font-semibold text-slate-900">Academic Achievements</h2>
            <ul className="mt-6 space-y-4 text-sm leading-7 text-slate-600">
              {achievements.map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="mt-2 h-2 w-2 rounded-full bg-indigo-600" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-[1.75rem] border border-slate-200 bg-white p-8 shadow-sm">
            <h2 className="text-2xl font-semibold text-slate-900">Beyond Academics</h2>
            <ul className="mt-6 space-y-4 text-sm leading-7 text-slate-600">
              {extracurricular.map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="mt-2 h-2 w-2 rounded-full bg-teal-600" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="mt-8 rounded-[1.75rem] border border-slate-200 bg-gradient-to-r from-slate-900 to-indigo-950 p-8 text-white shadow-sm">
          <h2 className="text-2xl font-semibold">Core Competencies</h2>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              "Python Programming",
              "SQL",
              "Machine Learning",
              "Natural Language Processing",
              "Large Language Models",
              "Web Development",
              "Operations Management",
              "Team Coordination",
              "Analytical & Critical Thinking",
              "Communication & Leadership",
              "Teaching & Mentoring",
              "Healthcare Process Improvement",
            ].map((skill) => (
              <div key={skill} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-4 text-sm">
                {skill}
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
