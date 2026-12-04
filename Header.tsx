interface HeaderProps {
  onReset: () => void;
  onNavigateSection: (sectionId: string) => void;
  activeSection: string;
}

export function Header({ onReset, onNavigateSection, activeSection }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Wordmark (one element, single line, display font) */}
        <button
          onClick={onReset}
          className="text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 hover:text-sky-700 transition-colors text-left"
        >
          Mini Project
        </button>

        {/* Zone 2: Clean single-line navigation links */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
          <button
            onClick={() => onNavigateSection('workspace')}
            className={`whitespace-nowrap shrink-0 transition-colors hover:text-slate-900 ${
              activeSection === 'workspace' ? 'text-sky-700 font-semibold' : ''
            }`}
          >
            Diagnostic Scan
          </button>
          <button
            onClick={() => onNavigateSection('standards')}
            className={`whitespace-nowrap shrink-0 transition-colors hover:text-slate-900 ${
              activeSection === 'standards' ? 'text-sky-700 font-semibold' : ''
            }`}
          >
            LOCS III Standards
          </button>
          <button
            onClick={() => onNavigateSection('samples')}
            className={`whitespace-nowrap shrink-0 transition-colors hover:text-slate-900 ${
              activeSection === 'samples' ? 'text-sky-700 font-semibold' : ''
            }`}
          >
            Reference Library
          </button>
          <button
            onClick={() => onNavigateSection('methodology')}
            className={`whitespace-nowrap shrink-0 transition-colors hover:text-slate-900 ${
              activeSection === 'methodology' ? 'text-sky-700 font-semibold' : ''
            }`}
          >
            Methodology
          </button>
        </nav>

        {/* Zone 3: One Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={onReset}
            className="px-4 py-2 text-xs font-semibold text-white bg-sky-700 hover:bg-sky-800 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700"
          >
            New Screening
          </button>
        </div>
      </div>
    </header>
  );
}
