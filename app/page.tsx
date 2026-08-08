export default function Home() {
  return (
    <main className="site-shell">
      <iframe
        className="laboratory-frame"
        src="/laboratorio.html"
        title="Estimador gráfico de curvas NRe–Np para agitadores"
        allow="fullscreen"
      />
      <noscript>
        Este laboratorio requiere JavaScript para realizar los cálculos, mostrar
        los gráficos y ejecutar la animación.
      </noscript>
    </main>
  );
}
