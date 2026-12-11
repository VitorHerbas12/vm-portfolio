import LogoLoop from './ui/LogoLoop';
import {
  HtmlLogo,
  CssLogo,
  JsLogo,
  ReactLogo,
  ViteLogo,
  PythonLogo,
  GithubLogo,
  VercelLogo,
  FigmaLogo,
  BlenderLogo
} from './ui/Icons';

const logos = [
  { node: <ReactLogo />, title: 'React', hoverColor: '#61DAFB' },
  { node: <JsLogo />, title: 'JavaScript', hoverColor: '#F7DF1E' },
  { node: <PythonLogo />, title: 'Python', hoverColor: '#FFD43B' },
  { node: <ViteLogo />, title: 'Vite', hoverColor: '#BD34FE' },
  { node: <FigmaLogo />, title: 'Figma', hoverColor: '#FF7262' },
  { node: <HtmlLogo />, title: 'HTML5', hoverColor: '#E44D26' },
  { node: <CssLogo />, title: 'CSS3', hoverColor: '#264DE4' },
  { node: <GithubLogo />, title: 'GitHub', hoverColor: '#FFFFFF' },
  { node: <VercelLogo />, title: 'Vercel', hoverColor: '#FFFFFF' },
  { node: <BlenderLogo />, title: 'Blender 3D', hoverColor: '#EA7600' }
];

export default function TechTicker() {
  return (
    <section className="tech-ticker-section" aria-label="Tecnologias que uso">
      <div className="tech-ticker-header">
        <span className="tech-ticker-badge">// FERRAMENTAS DO DIA A DIA</span>
        <span className="tech-ticker-hint">ARRASTE OU PASSE O MOUSE</span>
      </div>

      <div className="tech-ticker-wrap">
        <LogoLoop
          logos={logos}
          speed={70}
          direction="left"
          logoHeight={38}
          gap={60}
          hoverSpeed={10}
          scaleOnHover
          labels="hover"
          fadeOut
          fadeOutWidth={0.18}
          draggable
          ariaLabel="Tecnologias e ferramentas"
        />
      </div>
    </section>
  );
}
