import { useState } from 'react';
import { site } from '../data/site';
import SplitText from './ui/SplitText';

export default function Contact() {
  // 'idle' | 'ok' | 'erro'
  const [copyState, setCopyState] = useState('idle');

  const copyEmail = async () => {
    let ok = false;
    try {
      await navigator.clipboard.writeText(site.email);
      ok = true;
    } catch {
      // Navegadores sem permissão de área de transferência: método antigo
      const campo = document.createElement('textarea');
      campo.value = site.email;
      campo.setAttribute('readonly', '');
      campo.style.position = 'fixed';
      campo.style.opacity = '0';
      document.body.appendChild(campo);
      campo.select();
      try { ok = document.execCommand('copy'); } catch { ok = false; }
      campo.remove();
    }
    setCopyState(ok ? 'ok' : 'erro');
    setTimeout(() => setCopyState('idle'), 2500);
  };

  const copyLabel = {
    idle: 'Copiar e-mail',
    ok: '✓ E-mail copiado!',
    erro: site.email,
  }[copyState];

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
        <button type="button" className="button button-copy" onClick={copyEmail} aria-live="polite">
          {copyLabel}
        </button>
        <a className="button" href={site.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
        <a className="button" href={site.github} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
      </div>
    </section>
  );
}
