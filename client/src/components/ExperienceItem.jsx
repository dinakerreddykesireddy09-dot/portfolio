function ExperienceItem({ dates, title, company, bullets }) {
  return (
    <li className="relative">
      <span className="absolute -left-[29px] top-1 w-2.5 h-2.5 rounded-full bg-teal-400" />
      <span className="font-mono text-xs text-teal-400">{dates}</span>
      <h3 className="text-lg my-1">
        {title} <span className="text-slate-500 font-normal">· {company}</span>
      </h3>
      <ul className="flex flex-col gap-2 text-sm text-slate-400">
        {bullets.map((bullet) => (
          <li key={bullet}>— {bullet}</li>
        ))}
      </ul>
    </li>
  )
}

export default ExperienceItem
