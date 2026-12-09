import { Link } from "react-router-dom";
import Logo from "../components/Logo";
import { useAuth } from "../context/AuthContext";
import { APP_NAME, TAGLINE } from "../brand";
import { btnCls, btnPrimary } from "../styles";

const audiences = [
  {
    role: "For students",
    title: "Stay on top of your work",
    points: [
      "See your courses, deadlines and timetable in one place",
      "Upload your assignment files and submit before the deadline",
      "Read your tutor's grade and feedback",
      "Track your grades and progress in every course",
    ],
    cta: "Sign up as a student",
    to: "/signup",
  },
  {
    role: "For tutors",
    title: "Teach and grade in one dashboard",
    points: [
      "Create courses and set assignments with deadlines",
      "Receive student submissions and download their files",
      "Grade work and leave feedback for each student",
      "See every student's submissions and average grade",
    ],
    cta: "Sign up as a tutor",
    to: "/signup-tutor",
  },
];

// Sample content for the project demo, not real student feedback.
const reviews = [
  { name: "Amaka O.", program: "Computer Science", text: "I stopped missing deadlines once everything was in one place." },
  { name: "Tunde A.", program: "Information Systems", text: "I upload my work here and see my grade and feedback the same week." },
  { name: "Dr. Bello", program: "Tutor, Software Engineering", text: "All submissions are in one list, so grading takes far less time." },
];

export default function Landing() {
  const { user } = useAuth();

  return (
    <div className="min-h-screen">
      <header className="border-b border-line bg-surf">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 md:px-7">
          <Logo />
          <nav className="flex items-center gap-2">
            {user ? (
              <Link to="/dashboard" className={btnPrimary}>
                Go to dashboard
              </Link>
            ) : (
              <>
                <Link to="/login" className={btnCls}>
                  Log in
                </Link>
                <Link to="/signup" className={btnPrimary}>
                  Sign up
                </Link>
              </>
            )}
          </nav>
        </div>
      </header>

      <main>
        <section className="mx-auto max-w-6xl px-4 py-14 md:px-7 md:py-20">
          <div>
            <p className="mb-3 text-sm font-medium text-pri">{TAGLINE}</p>
            <h1 className="text-4xl font-semibold leading-tight tracking-tight md:text-5xl">
              Where students and tutors work together.
            </h1>
            <p className="mt-4 max-w-md text-lg text-mut">
              {APP_NAME} lets students submit assignments and track their grades, and gives tutors one place
              to set work, review submissions and grade them.
            </p>
          </div>

        </section>

        <section className="border-y border-line bg-surf">
          <div className="mx-auto max-w-6xl px-4 py-12 md:px-7">
            <h2 className="text-2xl font-semibold">One platform, two roles</h2>
            <p className="text-sm text-mut">Choose the account that fits you.</p>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {audiences.map((a) => (
                <div key={a.role} className="flex flex-col rounded-xl border border-line bg-bg p-5">
                  <span className="text-sm font-medium text-pri">{a.role}</span>
                  <h3 className="mt-1 text-lg font-semibold">{a.title}</h3>
                  <ul className="mt-3 grid flex-1 gap-2 text-sm text-mut">
                    {a.points.map((p) => (
                      <li key={p} className="flex gap-2">
                        <span aria-hidden="true" className="text-pri">✓</span>
                        {p}
                      </li>
                    ))}
                  </ul>
                  <Link to={user ? "/dashboard" : a.to} className={`${btnPrimary} mt-5 text-center`}>
                    {user ? "Go to dashboard" : a.cta}
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 py-12 md:px-7">
          <h2 className="text-2xl font-semibold">What students say</h2>
          <p className="text-sm text-mut">Sample reviews for this demo.</p>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {reviews.map((r) => (
              <figure key={r.name} className="rounded-xl border border-line bg-surf p-5">
                <blockquote className="text-sm">“{r.text}”</blockquote>
                <figcaption className="mt-4 flex items-center gap-3">
                  <span className="grid h-9 w-9 place-items-center rounded-full bg-pri-soft text-sm font-medium text-pri">
                    {r.name[0]}
                  </span>
                  <span className="text-sm">
                    <span className="block font-medium">{r.name}</span>
                    <span className="text-mut">{r.program}</span>
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-line bg-surf">
        <div className="mx-auto max-w-6xl px-4 py-5 text-sm text-mut md:px-7">
          © {new Date().getFullYear()} {APP_NAME} · {TAGLINE}
        </div>
      </footer>
    </div>
  );
}
