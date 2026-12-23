const schools = [
  {
    degree: 'M.S. Computer Science',
    details: 'Florida International University · 2022 – 2024 · GPA 3.87/4',
  },
  {
    degree: 'B.S. Computer Science',
    details: 'IARE, Hyderabad, India · 2016 – 2020 · GPA 8.31/10',
  },
]

function Education() {
  return (
    <section id="education" className="py-16 border-t border-slate-800 px-4">
      <div className="max-w-4xl mx-auto">
        <h2 className="flex items-center gap-2 text-2xl font-bold mb-8">
          <span className="font-mono text-teal-400 text-base">05</span> Education
        </h2>
        <div className="grid sm:grid-cols-2 gap-8">
          {schools.map((school) => (
            <div key={school.degree}>
              <h3 className="mb-1">{school.degree}</h3>
              <p className="text-sm text-slate-400">{school.details}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Education
