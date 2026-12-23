const pipeline = ['Source', 'Ingest', 'Transform', 'Warehouse', 'Insight']

function Hero() {
  return (
    <section id="home" className="py-16 sm:py-24 text-center px-4">
      <p className="font-mono text-teal-400 text-sm mb-2">// senior data engineer</p>
      <h1 className="text-4xl sm:text-5xl font-bold mb-4 bg-gradient-to-r from-slate-100 to-teal-400 bg-clip-text text-transparent">
        Dinaker Reddy
      </h1>
      <p className="text-slate-400 max-w-xl mx-auto mb-8">
        I build pipelines that turn messy, scattered data into reliable,
        analytics-ready systems — across finance, healthcare, and
        marketplace platforms.
      </p>

      <div className="flex flex-wrap justify-center gap-2 font-mono text-xs text-slate-400 mb-8">
        {pipeline.map((step, i) => (
          <span key={step} className="flex items-center gap-2">
            <span className="px-3 py-1 border border-slate-700 rounded-md">
              {step}
            </span>
            {i < pipeline.length - 1 && (
              <span className="text-teal-400 animate-pulse">→</span>
            )}
          </span>
        ))}
      </div>

      <div className="flex flex-wrap justify-center gap-4">
        <a
          href="#projects"
          className="px-6 py-3 rounded-lg font-semibold bg-teal-400 text-slate-900 hover:opacity-90"
        >
          View Projects
        </a>
        <a
          href="#contact"
          className="px-6 py-3 rounded-lg font-semibold border border-slate-700 text-slate-300 hover:border-teal-400 hover:text-teal-400"
        >
          Get In Touch
        </a>
      </div>
    </section>
  )
}

export default Hero
