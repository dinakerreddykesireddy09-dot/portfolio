function About() {
  return (
    <section id="about" className="py-16 border-t border-slate-800 px-4">
      <div className="max-w-4xl mx-auto">
        <h2 className="flex items-center gap-2 text-2xl font-bold mb-6">
          <span className="font-mono text-teal-400 text-base">01</span> About
        </h2>
        <p className="text-slate-400 max-w-2xl mb-4">
          I'm a Senior Data Engineer with 6+ years of experience designing
          batch and streaming pipelines, cloud data warehouses, and
          analytics-ready data models. I've built systems that process
          millions of records a day for financial services, healthcare, and
          digital marketplace companies — using Python, SQL, Spark, Kafka,
          Airflow, BigQuery, Snowflake, and Azure Databricks. I care about
          pipelines that aren't just fast, but reliable, well-documented, and
          easy for the next engineer to understand.
        </p>
        <p className="text-slate-500">📍 Miami, FL</p>
      </div>
    </section>
  )
}

export default About
