import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-teal-50/30 to-emerald-50/20">
      <main className="max-w-4xl mx-auto px-6 py-20 md:py-28 lg:py-32">
        <section className="text-center mb-16 md:mb-20">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-light text-slate-800 mb-6 tracking-tight">
            BreatheFlow
          </h1>
          <p className="text-lg md:text-xl text-slate-600 max-w-lg mx-auto mb-8 leading-relaxed">
            Find your calm with guided breathing exercises designed to help you relax, focus, and unwind.
          </p>
          <Link
            href="/practice"
            className="inline-block bg-teal-600 text-white px-10 py-5 rounded-2xl text-lg font-medium hover:bg-teal-700 transition-all duration-200 hover:shadow-lg hover:shadow-teal-600/25 hover:-translate-y-0.5"
          >
            Start Practice
          </Link>
          <p className="mt-4 text-sm text-slate-500">
            Take a moment to breathe. It only takes a minute.
          </p>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="bg-white/80 backdrop-blur-sm p-8 rounded-3xl shadow-sm border border-white/50 transition-shadow duration-200 hover:shadow-md"
            >
              <div className="w-12 h-12 bg-teal-100 rounded-2xl flex items-center justify-center mb-5">
                <span className="text-2xl">{feature.icon}</span>
              </div>
              <h3 className="text-xl font-medium text-slate-800 mb-3">{feature.title}</h3>
              <p className="text-slate-600 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </section>
      </main>
    </div>
  );
}

const features = [
  {
    icon: "🌿",
    title: "Calm Your Mind",
    description: "Slow, deliberate breathing helps quiet racing thoughts and brings mental clarity.",
  },
  {
    icon: "🧘",
    title: "Improve Focus",
    description: "Regular practice strengthens your ability to concentrate and stay present.",
  },
  {
    icon: "✨",
    title: "Reduce Stress",
    description: "Breathing exercises activate your body's relaxation response naturally.",
  },
];