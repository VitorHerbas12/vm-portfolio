import { useState } from 'react';
import { site } from '../data/site';
import SplitText from './ui/SplitText';

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText(site.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section id="contact" className="section contact">
      <p className="eyebrow">CONTATO</p>
      <h2>
        <SplitText
          text="VAMOS CONVERSAR?"
          tag="span"
          effect="rise"
          splitType="words"
          hoverEffect="lift"
          trigger="view"
          threshold={0.1}
          delay={35}
          duration={1.0}
        />
      </h2>
      <p>
        Quer trocar uma ideia sobre um projeto, uma oportunidade ou tecnologia? Me chame por e-mail ou pelo LinkedIn.
      </p>
      <div className="hero-actions">
        <a className="button primary" href={`mailto:${site.email}`}>Enviar e-mail</a>
        <button type="button" className="button button-copy" onClick={copyEmail}>
          {copied ? '✓ E-mail copiado!' : 'Copiar e-mail'}
        </button>
        <a className="button" href={site.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
        <a className="button" href={site.github} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
      </div>
    </section>
  );
}
