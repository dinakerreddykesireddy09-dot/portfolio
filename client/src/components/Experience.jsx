import ExperienceItem from './ExperienceItem'

const jobs = [
  {
    dates: 'Dec 2025 – Present',
    title: 'Senior Data Engineer',
    company: 'DuPont Registry',
    bullets: [
      "Architected the company's first centralized data warehouse on GCP BigQuery, unifying 10+ source systems into one source of truth.",
      'Designed a Medallion Architecture across 60+ Dataform models and cut reporting turnaround from days to hours.',
    ],
  },
  {
    dates: 'Aug 2023 – Dec 2025',
    title: 'Data Engineer',
    company: 'Fitch Ratings',
    bullets: [
      'Built a real-time Kafka ingestion pipeline for financial risk data, cutting latency by roughly one-third.',
      'Migrated legacy warehouses to Snowflake with zero data loss and minimal downtime.',
    ],
  },
  {
    dates: 'Jan 2021 – Aug 2022',
    title: 'Data Engineer',
    company: 'Citibank',
    bullets: [
      'Built scalable Azure Data Factory / Databricks pipelines processing 15M+ financial records weekly.',
      'Cut critical dashboard runtime from 8 minutes to under 2 through SQL optimization.',
    ],
  },
  {
    dates: 'Jul 2019 – Jan 2021',
    title: 'Data Engineer',
    company: 'Tezo',
    bullets: [
      'Consolidated healthcare claims (HL7/EDI) into a centralized warehouse for clinical reporting.',
      'Enforced HIPAA/PHI governance while securely handling 5M+ patient records.',
    ],
  },
]

function Experience() {
  return (
    <section id="experience" className="py-16 border-t border-slate-800 px-4">
      <div className="max-w-4xl mx-auto">
        <h2 className="flex items-center gap-2 text-2xl font-bold mb-8">
          <span className="font-mono text-teal-400 text-base">03</span> Experience
        </h2>
        <ol className="flex flex-col gap-8 border-l-2 border-slate-800 pl-8">
          {jobs.map((job) => (
            <ExperienceItem key={job.company} {...job} />
          ))}
        </ol>
      </div>
    </section>
  )
}

export default Experience
