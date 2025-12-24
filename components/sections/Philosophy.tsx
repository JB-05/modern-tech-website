'use client'

const principles = [
  {
    title: 'Simplicity over cleverness',
    description:
      'The best solution is the one that is easiest to understand, maintain, and extend. Complexity is a cost we pay deliberately.',
  },
  {
    title: 'Systems thinking',
    description:
      'We consider the entire system—not just the code, but how it fits into the broader context of operations, teams, and business needs.',
  },
  {
    title: 'Long-term orientation',
    description:
      'We make decisions that compound over time. Technical debt is managed, not ignored. Architecture evolves, it does not decay.',
  },
  {
    title: 'Operational excellence',
    description:
      'Building is half the work. We design for observability, maintainability, and operational simplicity from the start.',
  },
  {
    title: 'Continuous learning',
    description:
      'Technology evolves. We stay current, but we also recognize when established patterns are the right choice.',
  },
]

export default function Philosophy() {
  const simplicity = principles.find((p) => p.title === 'Simplicity over cleverness')!
  const systems = principles.find((p) => p.title === 'Systems thinking')!
  const longTerm = principles.find((p) => p.title === 'Long-term orientation')!
  const operational = principles.find((p) => p.title === 'Operational excellence')!
  const continuous = principles.find((p) => p.title === 'Continuous learning')!

  return (
    <section
      id="philosophy"
      className="py-32 bg-background-light px-6 sm:px-8 lg:px-12"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 lg:gap-8 auto-rows-[minmax(0,auto)]">
          {/* Anchor tile */}
          <div
            className="bg-background-light border border-text-primary/10 rounded-lg p-8 sm:p-10 md:col-span-2 md:row-span-2 flex items-end transition-colors duration-300 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-text-primary/20 hover:border-text-primary/25 focus-visible:border-text-primary/25"
            tabIndex={0}
          >
            <p className="text-2xl sm:text-3xl lg:text-4xl font-normal text-text-primary leading-relaxed max-w-xl">
              We hold strong opinions about how good software should be built.
            </p>
          </div>

          {/* Simplicity over cleverness */}
          <div
            className="bg-background-light border border-text-primary/10 rounded-lg p-6 sm:p-8 md:col-span-2 transition-colors duration-300 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-text-primary/20 hover:border-text-primary/25 focus-visible:border-text-primary/25"
            tabIndex={0}
          >
            <h3 className="text-xl sm:text-2xl font-semibold text-text-primary mb-4">
              {simplicity.title}
            </h3>
            <p className="text-base text-text-muted font-normal leading-relaxed">
              {simplicity.description}
            </p>
          </div>

          {/* Systems thinking */}
          <div
            className="bg-background-light border border-text-primary/10 rounded-lg p-6 sm:p-8 md:col-span-2 transition-colors duration-300 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-text-primary/20 hover:border-text-primary/25 focus-visible:border-text-primary/25"
            tabIndex={0}
          >
            <h3 className="text-xl sm:text-2xl font-semibold text-text-primary mb-4">
              {systems.title}
            </h3>
            <p className="text-base text-text-muted font-normal leading-relaxed">
              {systems.description}
            </p>
          </div>

          {/* Long-term orientation */}
          <div
            className="bg-background-light border border-text-primary/10 rounded-lg p-6 sm:p-8 md:col-span-2 transition-colors duration-300 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-text-primary/20 hover:border-text-primary/25 focus-visible:border-text-primary/25"
            tabIndex={0}
          >
            <h3 className="text-xl sm:text-2xl font-semibold text-text-primary mb-4">
              {longTerm.title}
            </h3>
            <p className="text-base text-text-muted font-normal leading-relaxed">
              {longTerm.description}
            </p>
          </div>

          {/* Operational excellence */}
          <div
            className="bg-background-light border border-text-primary/10 rounded-lg p-6 sm:p-8 md:col-span-2 transition-colors duration-300 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-text-primary/20 hover:border-text-primary/25 focus-visible:border-text-primary/25"
            tabIndex={0}
          >
            <h3 className="text-xl sm:text-2xl font-semibold text-text-primary mb-4">
              {operational.title}
            </h3>
            <p className="text-base text-text-muted font-normal leading-relaxed">
              {operational.description}
            </p>
          </div>

          {/* Continuous learning – full width bottom */}
          <div
            className="bg-background-light border border-text-primary/10 rounded-lg p-6 sm:p-8 md:col-span-4 transition-colors duration-300 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-text-primary/20 hover:border-text-primary/25 focus-visible:border-text-primary/25"
            tabIndex={0}
          >
            <h3 className="text-xl sm:text-2xl font-semibold text-text-primary mb-4">
              {continuous.title}
            </h3>
            <p className="text-base text-text-muted font-normal leading-relaxed max-w-3xl">
              {continuous.description}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
