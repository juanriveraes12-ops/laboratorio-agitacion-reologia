export default function Home() {
  return (
    <main className="site-shell">
      <iframe
        className="laboratory-frame"
        src="/laboratorio.html"
        title="Laboratorio virtual de potencia de agitación y reología"
        allow="fullscreen"
      />
      <noscript>
        Este laboratorio requiere JavaScript para realizar los cálculos, mostrar
        los gráficos y ejecutar la animación.
      </noscript>
    </main>
  );
}
