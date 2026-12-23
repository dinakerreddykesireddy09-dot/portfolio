// A reusable piece: each skill category is rendered by this one component,
// just fed different data — the "props" pattern.
function SkillGroup({ title, items }) {
  return (
    <div>
      <h3 className="text-slate-400 text-sm mb-2">{title}</h3>
      <div className="flex flex-wrap gap-2">
        {items.map((item) => (
          <span
            key={item}
            className="text-xs px-3 py-1 rounded-full border border-slate-700 bg-slate-900"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}

export default SkillGroup
