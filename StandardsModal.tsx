import { X, BookOpen, Layers, ShieldCheck } from 'lucide-react';
import { SAMPLE_CASES } from '../services/sampleImages';
import { SampleCase } from '../types/cataract';

interface StandardsModalProps {
  activeTab: 'standards' | 'samples' | 'methodology' | null;
  onClose: () => void;
  onSelectSample: (sample: SampleCase) => void;
}

export function StandardsModal({ activeTab, onClose, onSelectSample }: StandardsModalProps) {
  if (!activeTab) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
      <div 
        className="bg-white border border-slate-200 rounded-xl max-w-3xl w-full max-h-[85vh] overflow-y-auto shadow-xl p-6 md:p-8 space-y-6"
        role="dialog"
        aria-modal="true"
      >
        <div className="flex items-center justify-between pb-4 border-b border-slate-200">
          <div className="flex items-center gap-2">
            {activeTab === 'standards' && <BookOpen className="w-5 h-5 text-sky-700" />}
            {activeTab === 'samples' && <Layers className="w-5 h-5 text-sky-700" />}
            {activeTab === 'methodology' && <ShieldCheck className="w-5 h-5 text-sky-700" />}
            <h2 className="text-xl font-bold text-slate-900 tracking-tight">
              {activeTab === 'standards' && 'Lens Opacities Classification System III (LOCS III)'}
              {activeTab === 'samples' && 'Pre-Calibrated Reference Cases'}
              {activeTab === 'methodology' && 'Ophthalmic Densitometry Methodology'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100 transition-colors"
            aria-label="Close dialog"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {activeTab === 'standards' && (
          <div className="space-y-4 text-sm text-slate-600 leading-relaxed">
            <p>
              The <strong>LOCS III</strong> system is the universally recognized clinical standard for grading age-related cataract severity and morphological type:
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg">
                <h3 className="font-semibold text-slate-900 mb-1">Nuclear Opalescence (NO) · Scale 0.1 – 6.0</h3>
                <p className="text-xs text-slate-600">
                  Measures the degree of light scattering and haziness inside the central fetal and juvenile crystalline nucleus.
                </p>
              </div>

              <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg">
                <h3 className="font-semibold text-slate-900 mb-1">Nuclear Color (NC) · Scale 0.1 – 6.0</h3>
                <p className="text-xs text-slate-600">
                  Quantifies brunescent and amber coloration shifts caused by chronic tryptophan photo-oxidation within the lens core.
                </p>
              </div>

              <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg">
                <h3 className="font-semibold text-slate-900 mb-1">Cortical Cataract (C) · Scale 0.1 – 5.0</h3>
                <p className="text-xs text-slate-600">
                  Assesses the total aggregate area of radial wedge-shaped spokes and water clefts invading the pupillary optical aperture.
                </p>
              </div>

              <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg">
                <h3 className="font-semibold text-slate-900 mb-1">Posterior Subcapsular (P) · Scale 0.1 – 5.0</h3>
                <p className="text-xs text-slate-600">
                  Evaluates granular plaque density immediately anterior to the posterior capsule right at the visual nodal point.
                </p>
              </div>
            </div>

            <p className="text-xs text-slate-500 pt-2 border-t border-slate-100">
              Clinical guidance: Scores ≥ 2.0 in any category indicate clinically manifest cataract warranting monitoring or surgical consideration based on patient symptom impact.
            </p>
          </div>
        )}

        {activeTab === 'samples' && (
          <div className="space-y-4">
            <p className="text-sm text-slate-600">
              Click any pre-calibrated reference sample below to immediately load and analyze it:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {SAMPLE_CASES.map((sample) => (
                <div
                  key={sample.id}
                  className="p-3 border border-slate-200 rounded-lg hover:border-sky-500 hover:bg-slate-50 transition-all flex gap-3 cursor-pointer"
                  onClick={() => {
                    onSelectSample(sample);
                    onClose();
                  }}
                >
                  <img
                    src={sample.imageUrl}
                    alt={sample.title}
                    referrerPolicy="no-referrer"
                    className="w-20 h-16 object-cover rounded bg-slate-900 shrink-0"
                  />
                  <div>
                    <h4 className="text-sm font-semibold text-slate-900">{sample.title}</h4>
                    <span className="text-xs font-mono text-slate-500 block mb-1">{sample.category}</span>
                    <span className={`text-xs font-mono font-semibold ${
                      sample.expectedVerdict === 'Cataract' ? 'text-amber-700' : 'text-emerald-700'
                    }`}>
                      {sample.expectedVerdict} · {sample.severity}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'methodology' && (
          <div className="space-y-4 text-sm text-slate-600 leading-relaxed">
            <h3 className="text-base font-semibold text-slate-900">
              Optical Density & Slit-Lamp Segmentation Protocol
            </h3>
            <p>
              The anterior segment evaluation simulates optical densitometry through the following analytical phases:
            </p>
            <ol className="list-decimal pl-5 space-y-2 text-xs text-slate-700">
              <li>
                <strong>Corneal Glare Filtering & Reticle Alignment:</strong> Eliminates specular Purkinje reflection highlights that would artificially distort mean optical transmittance.
              </li>
              <li>
                <strong>Pupillary Aperture Segmentation:</strong> Isolates the 3.0mm to 5.0mm optical zone where crystalline opacity degrades visual acuity.
              </li>
              <li>
                <strong>Color & Backscatter Profiling:</strong> Determines chromatic shift (amber-brunescence) and luminance scattering ratio.
              </li>
              <li>
                <strong>Visual Acuity Projection:</strong> Correlates optical transmission loss with anticipated Snellen and LogMAR functional acuity.
              </li>
            </ol>
            <div className="p-3 bg-slate-50 border border-slate-200 rounded text-xs text-slate-500">
              Note: This application provides automated clinical simulation for educational, screening demonstration, and project evaluation purposes.
            </div>
          </div>
        )}

        <div className="pt-4 border-t border-slate-200 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
          >
            Dismiss
          </button>
        </div>
      </div>
    </div>
  );
}
