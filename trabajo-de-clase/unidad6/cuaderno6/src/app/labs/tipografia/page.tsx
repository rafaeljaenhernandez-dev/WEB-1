export const metadata = { title: "Tipografía" };

const TAMANOS = ["text-sm", "text-base", "text-xl", "text-3xl", "text-5xl"];

export default function TipografiaPage() {
  return (
    <>
      <h1 className="text-2xl font-bold">🔤 Experimento: tipografía</h1>
      <div className="mt-6 space-y-2">
        {TAMANOS.map((clase) => (
          <p key={clase} className={clase}>
            {clase} · La base está operativa
          </p>
        ))}
      </div>
    </>
  );
}
