export default function MetricGrid({ metrics }) {
  return (
    <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {metrics.map((metric) => (
        <article key={metric.label} className="rounded-md border border-line bg-panel p-5">
          <p className="text-sm text-slate-400">{metric.label}</p>
          <p className="mt-3 text-3xl font-semibold text-white">{metric.value}</p>
          <p className="mt-2 text-xs text-slate-500">{metric.hint}</p>
        </article>
      ))}
    </section>
  );
}
