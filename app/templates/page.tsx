import { templates } from "@/data/templates";

export default function TemplatesPage() {
  return (
    <section className="px-6 py-16">
      <h2 className="text-3xl font-bold mb-8">Website Templates</h2>

      <div className="grid md:grid-cols-3 gap-6">
        {templates.map((t) => (
          <div key={t.slug} className="border rounded-xl p-6">
            <h3 className="text-xl font-semibold">{t.title}</h3>
            <p className="text-gray-600 mt-2">{t.description}</p>

            <p className="mt-4 font-medium">{t.price}</p>

            <div className="mt-6 flex gap-3">
              <a href={`/templates/${t.slug}`} className="btn-primary">
                View Demo
              </a>
              <a href="/contact" className="btn-outline">
                Contact
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
