import Link from 'next/link';
import projectsData from '@/data/projects.json';
import { BeforeAfterSlider } from '../ui/BeforeAfterSlider';

// The first six projects in src/data/projects.json, in the order set there.
// The lead project shows a real before and after pair of the same house.
const LEAD_BEFORE = '/images/projects/trousdale-before.jpg';
const LEAD_AFTER = '/images/projects/trousdale-after.jpg';

export const FeaturedProjects = () => {
  const [lead, ...rest] = projectsData.slice(0, 6);

  return (
    <section className="w-full border-y border-gray-900 bg-navy-deep px-6 py-24 md:px-12 md:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 flex flex-col items-start justify-between gap-8 border-b border-gray-800 pb-10 md:flex-row md:items-end">
          <div>
            <h2 className="font-serif text-4xl font-bold leading-tight text-white md:text-5xl lg:text-6xl">Selected Work</h2>
            <p className="mt-4 max-w-xl text-lg text-gray-300">
              Estates, restorations, adaptive reuse and ground up projects built by Red Stag across Los Angeles.
            </p>
          </div>
          <Link href="/our-work" className="cta cta-ghost text-white">
            View All Work
          </Link>
        </div>

        <div className="grid gap-10 lg:grid-cols-2">
          <div className="lg:row-span-2">
            <BeforeAfterSlider
              beforeImage={LEAD_BEFORE}
              afterImage={LEAD_AFTER}
              altText={`Rear of the ${lead.title} house and pool`}
              labelBefore="DURING"
              labelAfter="COMPLETE"
            />
            <Link href={`/projects/${lead.slug}`} className="group mt-6 block">
              <p className="font-serif text-3xl font-bold text-white group-hover:underline">{lead.title}</p>
              <p className="mt-2 text-xs font-semibold uppercase tracking-[0.18em] text-gray-300">
                {lead.category} · {lead.location}
              </p>
              <p className="mt-4 max-w-xl leading-7 text-gray-300">Drag the handle to compare the property during construction and after completion.</p>
            </Link>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:col-start-2">
            {rest.slice(0, 4).map((project) => (
              <Link key={project.slug} href={`/projects/${project.slug}`} className="group block">
                <div className="relative aspect-[4/3] overflow-hidden bg-navy-light">
                  <img
                    src={project.coverImage}
                    alt={project.coverAlt}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  {'rendering' in project && project.rendering ? (
                    <span className="absolute left-3 top-3 bg-navy-deep/80 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-white">
                      Rendering
                    </span>
                  ) : null}
                </div>
                <p className="mt-4 font-serif text-xl font-bold text-white group-hover:underline">{project.title}</p>
                <p className="mt-1 text-xs font-semibold uppercase tracking-[0.16em] text-gray-300">
                  {project.category} · {project.location}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
