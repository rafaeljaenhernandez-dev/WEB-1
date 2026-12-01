// Logotipo: el semáforo en vertical con la luz verde encendida.
export default function Marca() {
  return (
    <span className="flex items-center gap-2.5">
      <span
        aria-hidden="true"
        className="flex h-9 w-4 flex-col items-center justify-between rounded-full bg-noche py-1 dark:bg-noche-alta dark:ring-1 dark:ring-linea-noche"
      >
        <span className="size-2 rounded-full bg-rojo/35" />
        <span className="size-2 rounded-full bg-ambar/35" />
        <span className="size-2 rounded-full bg-verde" />
      </span>
      <span className="titular text-xl">AforoYa</span>
    </span>
  );
}
