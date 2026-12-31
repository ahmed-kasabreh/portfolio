
export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-950 px-6 text-white">
      <div className="w-full max-w-3xl text-center">
        <p className="mb-6 text-sm font-semibold uppercase tracking-widest text-emerald-400">
          Software Engineering Portfolio
        </p>

        <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
          Ahmed Adnan Al Kasabreh
        </h1>

        <p className="mt-6 text-lg text-slate-400">
          Final-year Software Engineering student
          at Al Ain University.
        </p>

        <p className="mt-2 text-slate-400">
          Abu Dhabi, United Arab Emirates
        </p>

        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <a
            href="https://github.com/ahmed-kasabreh"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg bg-white px-6 py-3 font-semibold text-slate-950 transition hover:bg-slate-200"
          >
            GitHub Profile
          </a>

          <a
            href="mailto:ahmedkasabreh20@gmail.com"
            className="rounded-lg border border-slate-600 px-6 py-3 font-semibold transition hover:bg-slate-800"
          >
            Contact Me
          </a>
        </div>

        <div className="mt-12 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-2 text-sm text-emerald-400">
          <span className="h-2 w-2 rounded-full bg-emerald-400" />
          Portfolio under development
        </div>
      </div>
    </main>
  );
}
