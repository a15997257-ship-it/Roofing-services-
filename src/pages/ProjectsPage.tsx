import {ArrowRight, CheckCircle2} from 'lucide-react';
import React, {useState} from 'react';
import {ProjectCategory, PROJECTS_GALLERY} from '../data/projects';

interface ProjectsPageProps {
  onNavigate: (path: string, preselectService?: string) => void;
}

const CATEGORIES: ProjectCategory[] = [
  'All',
  'Traditional London Roofs',
  'Roof Replacement',
  'Flat Roofing',
  'Roofing Repairs',
  'Lead Flashing',
  'Gutter Repairs',
];

export const ProjectsPage: React.FC<ProjectsPageProps> = ({onNavigate}) => {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('All');
  const [viewModeById, setViewModeById] = useState<Record<string, 'after' | 'before'>>({});

  const visibleProjects =
    selectedCategory === 'All'
      ? PROJECTS_GALLERY
      : PROJECTS_GALLERY.filter((p) => p.category === selectedCategory);

  const getMode = (id: string): 'after' | 'before' => viewModeById[id] || 'after';

  return (
    <div className="bg-[#F8F9FB]">
      {/* Dark Page Hero */}
      <section className="bg-[#080B10] text-white py-16 sm:py-20 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <p className="text-xs font-mono uppercase tracking-widest text-[#C6A15B]">
            Portfolio & Case Inspections
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold max-w-3xl [text-wrap:balance]">
            London Roofing Projects Gallery
          </h1>
          <p className="text-base text-slate-300 max-w-2xl leading-relaxed">
            Explore traditional London roofs, roof replacements, mastic asphalt flat roofing,
            bespoke lead flashings, heritage gutter repairs, and before-and-after restoration
            specifications across London boroughs.
          </p>
        </div>
      </section>

      {/* Filter Bar */}
      <section className="bg-white border-b border-slate-200 sticky top-16 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center gap-2 overflow-x-auto">
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-sm whitespace-nowrap shrink-0 transition-colors ${
                  active
                    ? 'bg-[#0B1324] text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </section>

      {/* Project Cards */}
      <section className="py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
          {visibleProjects.map((project) => {
            const mode = getMode(project.id);
            return (
              <article
                key={project.id}
                className="bg-white border border-slate-200 rounded-sm overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-72 bg-[#0B1324] overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.imageAlt}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      className={`w-full h-full object-cover transition-all duration-300 ${
                        mode === 'before' ? 'grayscale contrast-125 brightness-75' : ''
                      }`}
                    />
                    <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/85 via-black/45 to-transparent flex items-end justify-between gap-4">
                      <div>
                        <p className="text-xs font-mono text-[#C6A15B]">{project.location}</p>
                        <p className="text-xs text-slate-200">{project.scope}</p>
                      </div>
                      <div className="flex items-center bg-[#080B10]/90 border border-white/20 p-0.5 rounded-sm shrink-0">
                        <button
                          type="button"
                          onClick={() =>
                            setViewModeById((prev) => ({...prev, [project.id]: 'before'}))
                          }
                          className={`px-2.5 py-1 text-xs font-medium rounded-xs transition-colors ${
                            mode === 'before'
                              ? 'bg-[#C6A15B] text-[#080B10]'
                              : 'text-slate-300 hover:text-white'
                          }`}
                        >
                          Before Condition
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setViewModeById((prev) => ({...prev, [project.id]: 'after'}))
                          }
                          className={`px-2.5 py-1 text-xs font-medium rounded-xs transition-colors ${
                            mode === 'after'
                              ? 'bg-[#C6A15B] text-[#080B10]'
                              : 'text-slate-300 hover:text-white'
                          }`}
                        >
                          After Completion
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="p-6 sm:p-8 space-y-4">
                    <p className="text-xs font-mono text-[#856322]">{project.category}</p>
                    <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#0B1324]">
                      {project.title}
                    </h2>
                    <p className="text-sm text-slate-600 leading-relaxed">{project.summary}</p>

                    <div className="bg-slate-50 border border-slate-200 p-4 rounded-sm space-y-2">
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#0B1324]">
                        {mode === 'before'
                          ? 'Pre-Work Diagnostic Findings (Before)'
                          : 'Completed Restoration Outcome (After)'}
                      </p>
                      <p className="text-sm text-slate-700 leading-relaxed">
                        {mode === 'before' ? project.beforeState : project.afterState}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500 pt-1">
                      <span className="font-semibold text-[#0B1324]">Materials:</span>
                      {project.materials.map((mat, i) => (
                        <React.Fragment key={mat}>
                          <span>{mat}</span>
                          {i < project.materials.length - 1 && <span aria-hidden="true">·</span>}
                        </React.Fragment>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="px-6 sm:px-8 pb-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-xs text-emerald-800 font-medium">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>London Craftsmanship Standard</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => onNavigate('/request-a-free-quote')}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B1324] hover:text-[#856322] transition-colors"
                  >
                    <span>Quote Similar Project</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
};
