import type { ProjectData } from '../data/portfolio';
import { cn } from '../lib/cn';

const palettes: Record<ProjectData['id'], string> = {
  messagehub: 'from-blush-400 via-blush-500 to-blush-700',
  novabank: 'from-blush-700 via-blush-600 to-blush-400',
  guideapp: 'from-blush-300 via-blush-400 to-blush-600',
  ecommerce: 'from-blush-200 via-blush-400 to-blush-500',
  mri: 'from-blush-500 via-blush-600 to-blush-800',
};

/**
 * Illustration for a project card: the project's icon on a pink gradient,
 * surrounded by the channels / technologies it involves (taken from the CV).
 */
export function ProjectVisual({ project, large = false }: { project: ProjectData; large?: boolean }) {
  const Icon = project.icon;
  const words = project.visual;

  return (
    <div
      aria-hidden="true"
      className={cn(
        'relative overflow-hidden bg-linear-to-br',
        palettes[project.id],
        large ? 'h-56 sm:h-64 lg:h-full lg:min-h-[22rem]' : 'h-44',
      )}
    >
      {/* soft light + grid texture */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgb(255_255_255/0.35),transparent_55%)]" />
      <div className="absolute inset-0 opacity-25 [background-image:linear-gradient(rgb(255_255_255/0.35)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255/0.35)_1px,transparent_1px)] [background-size:28px_28px] [mask-image:radial-gradient(ellipse_at_center,#000_20%,transparent_75%)]" />

      {/* orbit rings */}
      <div className="absolute left-1/2 top-1/2 size-56 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/25" />
      <div className="absolute left-1/2 top-1/2 size-80 -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-white/20" />

      <div className="absolute left-1/2 top-1/2 grid size-20 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-3xl bg-white/90 text-blush-600 shadow-lift transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3">
        <Icon className="size-9" />
      </div>

      <ul className="absolute inset-0">
        {words.map((word, i) => {
          const angle = (i / words.length) * Math.PI * 2 - Math.PI / 2;
          const rx = large ? 36 : 38;
          const ry = large ? 34 : 33;
          return (
            <li
              key={word}
              className="absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full bg-white/20 px-2.5 py-1 text-[11px] font-semibold text-white ring-1 ring-white/35 backdrop-blur-sm transition-transform duration-500 group-hover:scale-105"
              style={{ left: `${50 + rx * Math.cos(angle)}%`, top: `${50 + ry * Math.sin(angle)}%` }}
            >
              {word}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
