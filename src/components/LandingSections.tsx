const pillars = [
  {
    title: "One calm dashboard",
    body: "Catalog, inventory signals, and orders live together—no tab juggling across five SaaS tools.",
  },
  {
    title: "Storefront that loads fast",
    body: "Mobile-first layouts, readable typography, and SEO-ready structure sized for small teams.",
  },
  {
    title: "Checkout you can explain",
    body: "Clear totals, shipping fields, and guest checkout—payments plumbing can plug in when you are ready.",
  },
];

export function LandingSections() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <div className="grid gap-10 md:grid-cols-3">
        {pillars.map((p) => (
          <div key={p.title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h3 className="font-display text-lg font-semibold text-slate-900">{p.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">{p.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
