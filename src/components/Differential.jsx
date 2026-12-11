import SplitText from './ui/SplitText';

export default function Differential() {
  return (
    <section className="statement">
      <p className="eyebrow">CLAREZA PARA QUEM USA. CUIDADO EM CADA DETALHE.</p>
      <h2>
        <SplitText
          text="DETALHES NÃO SÃO ENFEITE: SÃO O PRODUTO."
          tag="span"
          effect="flip"
          splitType="words"
          hoverEffect="wave"
          trigger="view"
          threshold={0.15}
          delay={40}
          duration={1.1}
        />
      </h2>
    </section>
  );
}
