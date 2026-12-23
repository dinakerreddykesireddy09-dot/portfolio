function Contact() {
  return (
    <section id="contact" className="py-16 border-t border-slate-800 px-4">
      <div className="max-w-4xl mx-auto">
        <h2 className="flex items-center gap-2 text-2xl font-bold mb-4">
          <span className="font-mono text-teal-400 text-base">06</span> Contact
        </h2>
        <p className="text-slate-400 mb-6">
          I'm open to new opportunities and conversations about data engineering.
        </p>
        <div className="flex flex-wrap gap-6 font-mono text-sm">
          <a href="mailto:dinakerreddyk94@gmail.com" className="hover:text-teal-400">
            dinakerreddyk94@gmail.com
          </a>
          <a
            href="https://linkedin.com/in/dinaker09"
            target="_blank"
            rel="noopener"
            className="hover:text-teal-400"
          >
            LinkedIn
          </a>
          <a
            href="https://github.com/dinakerreddyk"
            target="_blank"
            rel="noopener"
            className="hover:text-teal-400"
          >
            GitHub
          </a>
        </div>
      </div>
    </section>
  )
}

export default Contact
