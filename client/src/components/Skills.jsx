import SkillGroup from './SkillGroup'

const skillGroups = [
  { title: 'Languages', items: ['Python', 'SQL', 'Java'] },
  { title: 'Cloud', items: ['GCP', 'AWS', 'Azure'] },
  { title: 'Big Data & Streaming', items: ['Spark', 'PySpark', 'Kafka', 'Databricks'] },
  { title: 'ETL & Orchestration', items: ['Airflow', 'Dataform', 'Azure Data Factory', 'Informatica'] },
  { title: 'Warehousing & Modeling', items: ['BigQuery', 'Snowflake', 'Redshift', 'Star Schema', 'Medallion Architecture'] },
  { title: 'Visualization', items: ['Power BI', 'Tableau', 'Looker Studio'] },
]

function Skills() {
  return (
    <section id="skills" className="py-16 border-t border-slate-800 bg-slate-950/50 px-4">
      <div className="max-w-4xl mx-auto">
        <h2 className="flex items-center gap-2 text-2xl font-bold mb-8">
          <span className="font-mono text-teal-400 text-base">02</span> Skills
        </h2>
        <div className="grid sm:grid-cols-2 gap-8">
          {skillGroups.map((group) => (
            <SkillGroup key={group.title} title={group.title} items={group.items} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills
