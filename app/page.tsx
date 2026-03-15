export default function AcademicProfileSite() {
  const publications = [
    {
      title: "Quantum-inspired Research Project",
      venue: "Journal / Conference",
      year: "2026",
      link: "#",
    },
    {
      title: "Thermal Radiation and Field Theory Notes",
      venue: "Preprint / Working Paper",
      year: "2025",
      link: "#",
    },
    {
      title: "Inverse Problems in Quantum Systems",
      venue: "Project Manuscript",
      year: "2025",
      link: "#",
    },
  ];

  const research = [
    "Quantum computing and quantum circuits",
    "Quantum field theory and gravitation",
    "Inverse problems in physics",
    "Mathematical physics and computational modeling",
    "Student-led research and olympiad-level problem solving",
  ];

  const teaching = [
    "Physics olympiad mentoring",
    "Introductory quantum mechanics",
    "Mathematical methods for physics",
    "Research communication and scientific writing",
  ];

  const people = [
    "Arsen Almaskhan - student researcher",
    "Mentor / supervisor - Michael Good",
    "Collaborators - Global Youth Quantum Society",
  ];

  const media = [
    { label: "CV", href: "#" },
    { label: "Google Scholar / Publication List", href: "#" },
    { label: "Project Portfolio", href: "#" },
    { label: "Interview / Media Feature", href: "#" },
  ];

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <header className="sticky top-0 z-50 border-b bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a href="#home" className="text-lg font-semibold tracking-tight">
            Your Academic Website
          </a>
          <nav className="hidden gap-5 text-sm md:flex">
            <a href="#home" className="hover:underline">Home</a>
            <a href="#research" className="hover:underline">Research</a>
            <a href="#publications" className="hover:underline">Publications</a>
            <a href="#teaching" className="hover:underline">Teaching</a>
            <a href="#people" className="hover:underline">People</a>
            <a href="#media" className="hover:underline">Media</a>
            <a href="#join" className="hover:underline">Join</a>
          </nav>
        </div>
      </header>

      <main>
        <section id="home" className="border-b">
          <div className="mx-auto grid max-w-6xl gap-10 px-6 py-16 md:grid-cols-[1.3fr_0.7fr] md:py-24">
            <div>
              <p className="mb-4 text-sm uppercase tracking-[0.2em] text-slate-500">
                Home
              </p>
              <h1 className="max-w-3xl text-4xl font-semibold tracking-tight md:text-6xl">
                Your Research Group or Personal Academic Page
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-700">
                Welcome to my website. I work on physics, quantum science, mathematical modeling,
                and student-led research projects. This page is designed in the same academic style
                as the reference site: simple navigation, clear sections, and a clean research-first layout.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="#research"
                  className="rounded-2xl border px-5 py-3 text-sm font-medium shadow-sm transition hover:-translate-y-0.5"
                >
                  View Research
                </a>
                <a
                  href="#join"
                  className="rounded-2xl border px-5 py-3 text-sm font-medium shadow-sm transition hover:-translate-y-0.5"
                >
                  Contact / Join
                </a>
              </div>
            </div>
            <div className="flex items-start justify-center md:justify-end">
              <div className="w-full max-w-sm rounded-[2rem] border p-5 shadow-sm">
                <div className="aspect-[4/5] rounded-[1.5rem] border bg-slate-50" />
                <div className="mt-4 space-y-2">
                  <h2 className="text-xl font-semibold">Arsen Almaskhan</h2>
                  <p className="text-sm text-slate-600">Student Researcher / Founder / Physics Applicant</p>
                  <p className="text-sm text-slate-600">Shymkent, Kazakhstan</p>
                  <p className="text-sm text-slate-600">arsen.almaskhan.work@gmail.com</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="research" className="border-b">
          <div className="mx-auto max-w-6xl px-6 py-16">
            <p className="mb-4 text-sm uppercase tracking-[0.2em] text-slate-500">Research</p>
            <h2 className="text-3xl font-semibold tracking-tight">Research Interests</h2>
            <div className="mt-8 grid gap-4 md:grid-cols-2">
              {research.map((item) => (
                <div key={item} className="rounded-[1.5rem] border p-5 shadow-sm">
                  <p className="leading-7 text-slate-700">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="publications" className="border-b">
          <div className="mx-auto max-w-6xl px-6 py-16">
            <p className="mb-4 text-sm uppercase tracking-[0.2em] text-slate-500">Publications</p>
            <h2 className="text-3xl font-semibold tracking-tight">Selected Publications</h2>
            <div className="mt-8 space-y-4">
              {publications.map((pub) => (
                <a
                  key={pub.title}
                  href={pub.link}
                  className="block rounded-[1.5rem] border p-5 shadow-sm transition hover:-translate-y-0.5"
                >
                  <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                    <div>
                      <h3 className="text-lg font-semibold">{pub.title}</h3>
                      <p className="text-slate-600">{pub.venue}</p>
                    </div>
                    <span className="text-sm text-slate-500">{pub.year}</span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section id="teaching" className="border-b">
          <div className="mx-auto max-w-6xl px-6 py-16">
            <p className="mb-4 text-sm uppercase tracking-[0.2em] text-slate-500">Teaching</p>
            <h2 className="text-3xl font-semibold tracking-tight">Teaching and Mentoring</h2>
            <div className="mt-8 grid gap-4 md:grid-cols-2">
              {teaching.map((item) => (
                <div key={item} className="rounded-[1.5rem] border p-5 shadow-sm">
                  <p className="leading-7 text-slate-700">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="people" className="border-b">
          <div className="mx-auto max-w-6xl px-6 py-16">
            <p className="mb-4 text-sm uppercase tracking-[0.2em] text-slate-500">People</p>
            <h2 className="text-3xl font-semibold tracking-tight">People and Collaborators</h2>
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {people.map((person) => (
                <div key={person} className="rounded-[1.5rem] border p-5 shadow-sm">
                  <div className="mb-4 h-24 w-24 rounded-full border bg-slate-50" />
                  <p className="leading-7 text-slate-700">{person}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="media" className="border-b">
          <div className="mx-auto max-w-6xl px-6 py-16">
            <p className="mb-4 text-sm uppercase tracking-[0.2em] text-slate-500">Media</p>
            <h2 className="text-3xl font-semibold tracking-tight">Files and Links</h2>
            <div className="mt-8 grid gap-4 md:grid-cols-2">
              {media.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="rounded-[1.5rem] border p-5 shadow-sm transition hover:-translate-y-0.5"
                >
                  <p className="font-medium">{item.label}</p>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section id="join">
          <div className="mx-auto max-w-6xl px-6 py-16">
            <p className="mb-4 text-sm uppercase tracking-[0.2em] text-slate-500">Join</p>
            <h2 className="text-3xl font-semibold tracking-tight">Contact</h2>
            <div className="mt-8 rounded-[2rem] border p-8 shadow-sm">
              <p className="max-w-2xl leading-8 text-slate-700">
                For collaboration, mentoring, student projects, interviews, or research opportunities,
                contact me by email. You can also replace this block with a Google Form, application
                instructions, or a lab recruitment note.
              </p>
              <p className="mt-6 text-lg font-medium">arsen.almaskhan.media@gmai.com</p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
