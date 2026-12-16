export const metadata = { title: "Contacto" };

export default function ContactoPage() {
  return (
    <section className="space-y-3">
      <h1 className="text-3xl font-bold">Contacto</h1>
      <p className="text-slate-600">¿Quieres hablar de algún proyecto? Escríbeme por GitHub.</p>
      <a href="https://github.com/rafaeljaenhernandez-dev" className="text-acento underline">
        github.com/rafaeljaenhernandez-dev
      </a>
    </section>
  );
}
