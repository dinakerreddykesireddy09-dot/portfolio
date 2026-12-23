import { useEffect, useState } from 'react'

const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:3001'

function Projects() {
  const [projects, setProjects] = useState([])
  const [status, setStatus] = useState('loading') // 'loading' | 'ready' | 'error'

  useEffect(() => {
    fetch(`${API_URL}/api/projects`)
      .then((res) => res.json())
      .then((data) => {
        setProjects(data)
        setStatus('ready')
      })
      .catch(() => setStatus('error'))
  }, [])

  const slots = projects.length > 0 ? projects : [null, null, null]

  return (
    <section id="projects" className="py-16 border-t border-slate-800 bg-slate-950/50 px-4">
      <div className="max-w-4xl mx-auto">
        <h2 className="flex items-center gap-2 text-2xl font-bold mb-4">
          <span className="font-mono text-teal-400 text-base">04</span> Projects
        </h2>
        <p className="text-slate-500 text-sm mb-8">
          {status === 'error'
            ? "Couldn't reach the project server — showing placeholders."
            : 'Project write-ups coming soon.'}
        </p>
        <div className="grid sm:grid-cols-3 gap-4">
          {slots.map((project, i) =>
            project ? (
              <div key={project.id} className="border border-slate-700 rounded-xl p-6">
                <h3 className="font-semibold mb-2">{project.title}</h3>
                <p className="text-sm text-slate-400">{project.description}</p>
              </div>
            ) : (
              <div
                key={i}
                className="border border-dashed border-slate-700 rounded-xl p-6 text-center text-slate-500"
              >
                <div className="text-teal-400 text-2xl mb-2">+</div>
                <p>Project {i + 1}</p>
              </div>
            )
          )}
        </div>
      </div>
    </section>
  )
}

export default Projects
