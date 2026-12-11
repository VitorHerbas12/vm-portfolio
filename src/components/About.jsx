import SplitText from './ui/SplitText';

export default function About() {
  return (
    <section id="about" className="section split">
      <p className="eyebrow">SOBRE MIM</p>
      <div>
        <h2>
          <SplitText
            text="Aprendo construindo: cada projeto é uma ideia que vira código."
            tag="span"
            effect="blur"
            splitType="words"
            hoverEffect="lift"
            trigger="view"
            threshold={0.1}
            delay={30}
            duration={1.0}
          />
        </h2>
        <p>
          Sou Jovem Aprendiz na ZAMP, em São Paulo. No dia a dia, desenvolvo interfaces web e automações que deixam o trabalho mais simples. Gosto de cuidar tanto do visual quanto do código, e de transformar processos manuais em ferramentas que funcionam sozinhas, como o dashboard que sincroniza uma planilha com o GitHub Actions ou o convite interativo que nasceu em Python e virou página web.
        </p>
      </div>
    </section>
  );
}
