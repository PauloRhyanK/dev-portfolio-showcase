/** "Como é começar", desenhado: três degraus que crescem e uma linha que acompanha todos eles. */
export function Acompanhamento() {
  const degraus = ['Uma parte', 'Mais uma', 'Tudo rodando'];
  return (
    <div className="acompanha">
      <div className="acompanha-desenho" role="img" aria-label="A implantação cresce em três passos, e a KusterTech acompanha cada um deles.">
        <div className="degraus" aria-hidden="true">
          {degraus.map((d, i) => (<div key={d} className="degrau" style={{ ['--n' as string]: i + 1 }} data-reveal><span>{d}</span></div>))}
        </div>
        <div className="junto" aria-hidden="true" data-reveal><span>com você em cada passo</span></div>
      </div>
      <ul className="acompanha-frases">
        <li data-reveal>Você não precisa de tudo de uma vez.</li>
        <li data-reveal>Tem sempre alguém te ouvindo.</li>
        <li data-reveal>O ajuste entra na hora.</li>
        <li data-reveal>O produto cresce com você.</li>
      </ul>
    </div>
  );
}
