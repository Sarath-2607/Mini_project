import { useState } from 'react';
import { CataractReport } from '../types/cataract';
import { 
  CheckCircle2, 
  AlertTriangle, 
  Printer, 
  RotateCcw, 
  Eye, 
  Layers, 
  Crosshair, 
  Sliders, 
  FileText,
  Info
} from 'lucide-react';

interface DiagnosticReportProps {
  report: CataractReport;
  onReset: () => void;
  onReanalyze: () => void;
}

type ViewMode = 'standard' | 'heatmap' | 'reticle';

export function DiagnosticReport({ report, onReset, onReanalyze }: DiagnosticReportProps) {
  const [viewMode, setViewMode] = useState<ViewMode>('standard');
  const isCataract = report.verdict === 'Cataract';

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-8 print:p-0 print:space-y-4">
      {/* Action / Telemetry Ribbon */}
      <div className="bg-white border border-slate-200 rounded-xl p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono text-slate-500 mb-1">
            <span>{report.scanId}</span>
            <span aria-hidden="true">·</span>
            <span>{report.timestamp}</span>
            <span aria-hidden="true">·</span>
            <span>{report.imageFileName}</span>
          </div>
          <h1 className="text-xl font-bold text-slate-900 tracking-tight">
            Anterior Segment Diagnostic Report
          </h1>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center gap-2 print:hidden">
          <button
            type="button"
            onClick={handlePrint}
            className="px-3.5 py-2 text-xs font-semibold text-slate-700 bg-white hover:bg-slate-100 border border-slate-300 rounded-lg transition-colors flex items-center gap-1.5 focus-visible:outline-2 focus-visible:outline-slate-700"
          >
            <Printer className="w-3.5 h-3.5" aria-hidden="true" />
            Print Report
          </button>

          <button
            type="button"
            onClick={onReanalyze}
            className="px-3.5 py-2 text-xs font-semibold text-slate-700 bg-white hover:bg-slate-100 border border-slate-300 rounded-lg transition-colors flex items-center gap-1.5 focus-visible:outline-2 focus-visible:outline-slate-700"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            Re-scan
          </button>

          <button
            type="button"
            onClick={onReset}
            className="px-4 py-2 text-xs font-semibold text-white bg-sky-700 hover:bg-sky-800 rounded-lg transition-colors flex items-center gap-1.5 focus-visible:outline-2 focus-visible:outline-sky-700"
          >
            Upload Another
          </button>
        </div>
      </div>

      {/* Primary Diagnostic Verdict Card */}
      <div className={`border rounded-xl p-6 md:p-8 transition-colors ${
        isCataract 
          ? 'bg-amber-50/50 border-amber-300' 
          : 'bg-emerald-50/50 border-emerald-300'
      }`}>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          <div className="md:col-span-8 space-y-2">
            <div className="flex items-center gap-2 text-xs font-mono font-medium tracking-wide uppercase">
              {isCataract ? (
                <span className="text-amber-800 flex items-center gap-1.5">
                  <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0" />
                  Positive Diagnostic Finding
                </span>
              ) : (
                <span className="text-emerald-800 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                  Physiological Baseline
                </span>
              )}
              <span className="text-slate-400">·</span>
              <span className="text-slate-600">Severity: {report.severityStage}</span>
            </div>

            <div className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              <span className={isCataract ? 'text-amber-900' : 'text-emerald-900'}>
                {report.verdict}
              </span>
            </div>

            <p className="text-base text-slate-700 leading-relaxed max-w-2xl">
              {isCataract ? (
                <>Primary manifestation identified as <strong className="font-semibold text-slate-900">{report.primarySubtype}</strong> with measurable crystalline opacification and light transmission scatter.</>
              ) : (
                <>No clinically significant lens opacities detected. Crystalline lens exhibits standard optical clarity with physiological light transmission.</>
              )}
            </p>
          </div>

          <div className="md:col-span-4 bg-white/90 border border-slate-200 rounded-lg p-5 flex flex-col justify-center">
            <span className="text-xs uppercase font-mono tracking-wider text-slate-500 mb-1">
              Diagnostic Confidence
            </span>
            <div className="flex items-baseline gap-1.5">
              <span className="text-3xl font-mono font-bold text-slate-900 tabular-nums">
                {report.overallConfidence.toFixed(1)}
              </span>
              <span className="text-sm font-mono text-slate-600">%</span>
            </div>
            <div className="w-full bg-slate-200 rounded-full h-1.5 mt-2">
              <div 
                className={`h-1.5 rounded-full ${isCataract ? 'bg-amber-600' : 'bg-emerald-600'}`}
                style={{ width: `${report.overallConfidence}%` }}
              />
            </div>
            <span className="text-xs text-slate-500 mt-2">
              Based on multi-axis densitometry & LOCS III criteria
            </span>
          </div>
        </div>
      </div>

      {/* Main Grid: Visual Inspection Viewport + Optical Impact Metrics */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column (7 cols): Uploaded Image Inspection Viewport */}
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-5 md:p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-bold text-slate-900 tracking-tight">
                Anterior Segment Image Inspection
              </h2>
              <p className="text-xs text-slate-500">
                Uploaded ocular scan with clinical layer toggles
              </p>
            </div>

            {/* Interactive Viewport Toggles */}
            <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-lg self-start sm:self-auto">
              <button
                type="button"
                onClick={() => setViewMode('standard')}
                className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors flex items-center gap-1.5 ${
                  viewMode === 'standard'
                    ? 'bg-white text-slate-900 shadow-sm font-semibold'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Eye className="w-3.5 h-3.5" />
                Raw Image
              </button>
              <button
                type="button"
                onClick={() => setViewMode('heatmap')}
                className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors flex items-center gap-1.5 ${
                  viewMode === 'heatmap'
                    ? 'bg-white text-slate-900 shadow-sm font-semibold'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Layers className="w-3.5 h-3.5 text-amber-600" />
                Density Heatmap
              </button>
              <button
                type="button"
                onClick={() => setViewMode('reticle')}
                className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors flex items-center gap-1.5 ${
                  viewMode === 'reticle'
                    ? 'bg-white text-slate-900 shadow-sm font-semibold'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Crosshair className="w-3.5 h-3.5 text-sky-600" />
                Visual Axis
              </button>
            </div>
          </div>

          {/* Viewport Canvas Frame */}
          <div className="relative aspect-[4/3] rounded-lg overflow-hidden bg-slate-950 border border-slate-800 flex items-center justify-center">
            <img
              src={report.imageUrl}
              alt="Uploaded ocular capture"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />

            {/* Heatmap Overlay */}
            {viewMode === 'heatmap' && (
              <div className="absolute inset-0 pointer-events-none mix-blend-screen flex items-center justify-center">
                {isCataract ? (
                  <div className="w-56 h-56 rounded-full bg-gradient-radial from-amber-400/80 via-orange-500/50 to-transparent blur-md" />
                ) : (
                  <div className="w-48 h-48 rounded-full bg-gradient-radial from-emerald-400/40 via-teal-500/20 to-transparent blur-md" />
                )}
                {/* Isolines */}
                <div className="absolute w-44 h-44 rounded-full border border-amber-400/60" />
                <div className="absolute w-28 h-28 rounded-full border border-amber-300/80" />
              </div>
            )}

            {/* Reticle & Optical Alignment Overlay */}
            {viewMode === 'reticle' && (
              <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
                {/* 3mm and 5mm pupillary optic zones */}
                <div className="w-56 h-56 rounded-full border border-sky-400/70 border-dashed" />
                <div className="w-32 h-32 rounded-full border border-sky-400/90" />
                <div className="w-8 h-8 rounded-full border border-sky-300" />
                {/* Crosshairs */}
                <div className="absolute w-full h-[1px] bg-sky-400/40" />
                <div className="absolute h-full w-[1px] bg-sky-400/40" />
                {/* Zone Labels */}
                <span className="absolute top-8 left-8 text-[11px] font-mono text-sky-300 bg-slate-950/80 px-1.5 py-0.5 rounded border border-sky-800">
                  Ø 5.0mm Zone
                </span>
                <span className="absolute bottom-8 right-8 text-[11px] font-mono text-sky-300 bg-slate-950/80 px-1.5 py-0.5 rounded border border-sky-800">
                  Visual Axis (Nodal)
                </span>
              </div>
            )}

            {/* Corner telemetry tag */}
            <div className="absolute bottom-3 left-3 text-[11px] font-mono text-slate-300 bg-slate-950/80 px-2 py-1 rounded border border-slate-700/60">
              MODE: {viewMode.toUpperCase()}
            </div>
          </div>

          {/* Image Quality Metrics Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2 border-t border-slate-100 text-xs">
            <div className="p-2 bg-slate-50 rounded">
              <span className="text-slate-500 block">Pupil Centering</span>
              <span className="font-mono font-semibold text-slate-800 tabular-nums">
                {report.imageQuality.pupilCenteringScore}%
              </span>
            </div>
            <div className="p-2 bg-slate-50 rounded">
              <span className="text-slate-500 block">Focus Sharpness</span>
              <span className="font-mono font-semibold text-slate-800 tabular-nums">
                {report.imageQuality.focusSharpnessIndex}%
              </span>
            </div>
            <div className="p-2 bg-slate-50 rounded">
              <span className="text-slate-500 block">Corneal Artifact</span>
              <span className="font-mono font-semibold text-slate-800 tabular-nums">
                {report.imageQuality.cornealReflectionArtifact}%
              </span>
            </div>
            <div className="p-2 bg-slate-50 rounded">
              <span className="text-slate-500 block">Illumination</span>
              <span className="font-mono font-semibold text-slate-800 tabular-nums">
                {report.imageQuality.illuminationUniformity}%
              </span>
            </div>
          </div>
        </div>

        {/* Right Column (5 cols): Key Optical Telemetry & Functional Impact */}
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-5 md:p-6 space-y-6">
          <div>
            <h2 className="text-lg font-bold text-slate-900 tracking-tight">
              Optical & Functional Telemetry
            </h2>
            <p className="text-xs text-slate-500">
              Physical densitometry and visual acuity impact estimates
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {/* Metric 1: Lens Opacity Index */}
            <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg">
              <span className="text-xs uppercase font-mono tracking-wider text-slate-500 block mb-1">
                Lens Opacity Index (LOI)
              </span>
              <div className="flex items-baseline gap-1">
                <span className="text-2xl font-mono font-bold text-slate-900 tabular-nums">
                  {report.optical.lensOpacityIndex.toFixed(1)}
                </span>
                <span className="text-xs font-mono text-slate-500">%</span>
              </div>
              <span className="text-xs text-slate-500 block mt-1">
                {report.optical.lensOpacityIndex > 40 ? 'Abnormal scattering' : 'Physiological baseline'}
              </span>
            </div>

            {/* Metric 2: Transmission Loss */}
            <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg">
              <span className="text-xs uppercase font-mono tracking-wider text-slate-500 block mb-1">
                Transmission Loss
              </span>
              <div className="flex items-baseline gap-1">
                <span className="text-2xl font-mono font-bold text-slate-900 tabular-nums">
                  {report.optical.transmissionLoss.toFixed(1)}
                </span>
                <span className="text-xs font-mono text-slate-500">%</span>
              </div>
              <span className="text-xs text-slate-500 block mt-1">
                Pupillary axis obstruction
              </span>
            </div>

            {/* Metric 3: Estimated Visual Acuity (Snellen) */}
            <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg">
              <span className="text-xs uppercase font-mono tracking-wider text-slate-500 block mb-1">
                Estimated Snellen VA
              </span>
              <div className="flex items-baseline gap-1">
                <span className="text-2xl font-mono font-bold text-slate-900 tabular-nums">
                  {report.optical.estimatedSnellen}
                </span>
              </div>
              <span className="text-xs text-slate-500 block mt-1">
                LogMAR {report.optical.estimatedLogMAR.toFixed(2)}
              </span>
            </div>

            {/* Metric 4: Backscatter Intensity */}
            <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg">
              <span className="text-xs uppercase font-mono tracking-wider text-slate-500 block mb-1">
                Backscatter Index
              </span>
              <div className="flex items-baseline gap-1">
                <span className="text-2xl font-mono font-bold text-slate-900 tabular-nums">
                  {report.optical.backscatterIntensity}
                </span>
                <span className="text-xs font-mono text-slate-500">/ 255</span>
              </div>
              <span className="text-xs text-slate-500 block mt-1">
                Slit-lamp scatter reflectance
              </span>
            </div>
          </div>

          {/* Contrast Sensitivity Reduction Bar */}
          <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-slate-700">Contrast Sensitivity Loss</span>
              <span className="font-mono font-bold text-slate-900 tabular-nums">
                {report.optical.contrastSensitivityReduction.toFixed(1)}%
              </span>
            </div>
            <div className="w-full bg-slate-200 rounded-full h-2">
              <div
                className={`h-2 rounded-full ${
                  report.optical.contrastSensitivityReduction > 30 ? 'bg-amber-600' : 'bg-emerald-600'
                }`}
                style={{ width: `${Math.min(100, report.optical.contrastSensitivityReduction)}%` }}
              />
            </div>
            <p className="text-xs text-slate-500">
              Quantifies photopic and mesopic vision attenuation caused by intraocular light forward scatter.
            </p>
          </div>

          {/* Clinical Triage Recommendation Box */}
          <div className="p-4 bg-sky-50 border border-sky-200 rounded-lg space-y-2">
            <div className="flex items-center gap-2 text-xs font-mono font-semibold text-sky-900 uppercase">
              <FileText className="w-4 h-4 text-sky-700" />
              <span>Triage Disposition</span>
            </div>
            <p className="text-sm font-semibold text-slate-900">
              {report.triageRecommendation}
            </p>
            <div className="text-xs text-slate-600 flex items-center gap-1.5 pt-1">
              <span>Follow-up window:</span>
              <strong className="font-mono text-sky-800">{report.followUpWindow}</strong>
            </div>
          </div>
        </div>
      </div>

      {/* Cataract Type Breakdown Matrix (Indicate Yes or No for each type as requested!) */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 md:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="text-lg font-bold text-slate-900 tracking-tight">
              Cataract Morphological Subtype Breakdown
            </h2>
            <p className="text-sm text-slate-500">
              Individual evaluation indicating presence (Yes / No), confidence score, anatomical site, and morphological grade.
            </p>
          </div>
          <span className="text-xs font-mono text-slate-500">
            LOCS III Subtyping Standard
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 text-xs font-mono uppercase text-slate-500">
                <th className="py-3 px-3 font-semibold">Cataract Subtype</th>
                <th className="py-3 px-3 font-semibold text-center">Status</th>
                <th className="py-3 px-3 font-semibold text-right">Confidence</th>
                <th className="py-3 px-3 font-semibold">Severity Grade</th>
                <th className="py-3 px-3 font-semibold">Anatomical Site</th>
                <th className="py-3 px-3 font-semibold hidden md:table-cell">Diagnostic Morphology</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {report.types.map((type) => (
                <tr key={type.id} className="hover:bg-slate-50/60 transition-colors">
                  <td className="py-3.5 px-3">
                    <div className="font-semibold text-slate-900">{type.name}</div>
                    <div className="text-xs font-mono text-slate-500">{type.code}</div>
                  </td>
                  <td className="py-3.5 px-3 text-center">
                    {type.present ? (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded text-xs font-mono font-bold bg-amber-100 text-amber-900 border border-amber-300">
                        YES
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded text-xs font-mono font-medium bg-slate-100 text-slate-700 border border-slate-200">
                        NO
                      </span>
                    )}
                  </td>
                  <td className="py-3.5 px-3 text-right font-mono font-semibold text-slate-900 tabular-nums">
                    {type.confidence.toFixed(1)}%
                  </td>
                  <td className="py-3.5 px-3">
                    <span className={`text-xs font-mono ${
                      type.severityGrade !== 'None' ? 'font-bold text-amber-900' : 'text-slate-500'
                    }`}>
                      {type.severityGrade}
                    </span>
                  </td>
                  <td className="py-3.5 px-3 text-xs text-slate-600">
                    {type.anatomicalLocation}
                  </td>
                  <td className="py-3.5 px-3 text-xs text-slate-600 hidden md:table-cell">
                    {type.morphology}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* LOCS III Standardized Scores (Lens Opacities Classification System III) */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 md:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="text-lg font-bold text-slate-900 tracking-tight">
              Lens Opacities Classification System III (LOCS III)
            </h2>
            <p className="text-sm text-slate-500">
              International ophthalmic reference scales for nuclear opalescence, nuclear color, cortical, and posterior subcapsular opacification.
            </p>
          </div>
          <div className="flex items-center gap-1 text-xs text-slate-500">
            <Info className="w-3.5 h-3.5" />
            <span>Scores ≥ 2.0 indicate clinically manifest cataract</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* LOCS 1: Nuclear Opalescence (NO) */}
          <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono uppercase text-slate-600">Nuclear Opalescence</span>
              <span className="text-xs font-mono text-slate-400">Scale 0.1 - 6.0</span>
            </div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-3xl font-mono font-bold text-slate-900 tabular-nums">
                {report.locs3.nuclearOpalescence.toFixed(1)}
              </span>
              <span className="text-xs font-mono text-slate-500">NO</span>
            </div>
            <div className="w-full bg-slate-200 rounded-full h-2">
              <div
                className={`h-2 rounded-full ${
                  report.locs3.nuclearOpalescence >= 2.0 ? 'bg-amber-600' : 'bg-emerald-600'
                }`}
                style={{ width: `${(report.locs3.nuclearOpalescence / 6.0) * 100}%` }}
              />
            </div>
            <span className="text-xs text-slate-500 block">
              {report.locs3.nuclearOpalescence >= 2.0 ? 'Central nuclear scatter' : 'Clear nucleus'}
            </span>
          </div>

          {/* LOCS 2: Nuclear Color (NC) */}
          <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono uppercase text-slate-600">Nuclear Color</span>
              <span className="text-xs font-mono text-slate-400">Scale 0.1 - 6.0</span>
            </div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-3xl font-mono font-bold text-slate-900 tabular-nums">
                {report.locs3.nuclearColor.toFixed(1)}
              </span>
              <span className="text-xs font-mono text-slate-500">NC</span>
            </div>
            <div className="w-full bg-slate-200 rounded-full h-2">
              <div
                className={`h-2 rounded-full ${
                  report.locs3.nuclearColor >= 2.0 ? 'bg-amber-600' : 'bg-emerald-600'
                }`}
                style={{ width: `${(report.locs3.nuclearColor / 6.0) * 100}%` }}
              />
            </div>
            <span className="text-xs text-slate-500 block">
              {report.locs3.nuclearColor >= 2.0 ? 'Brunescent / amber hue' : 'Physiological tint'}
            </span>
          </div>

          {/* LOCS 3: Cortical (C) */}
          <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono uppercase text-slate-600">Cortical Spoking</span>
              <span className="text-xs font-mono text-slate-400">Scale 0.1 - 5.0</span>
            </div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-3xl font-mono font-bold text-slate-900 tabular-nums">
                {report.locs3.cortical.toFixed(1)}
              </span>
              <span className="text-xs font-mono text-slate-500">C</span>
            </div>
            <div className="w-full bg-slate-200 rounded-full h-2">
              <div
                className={`h-2 rounded-full ${
                  report.locs3.cortical >= 2.0 ? 'bg-amber-600' : 'bg-emerald-600'
                }`}
                style={{ width: `${(report.locs3.cortical / 5.0) * 100}%` }}
              />
            </div>
            <span className="text-xs text-slate-500 block">
              {report.locs3.cortical >= 2.0 ? 'Radial spoke extension' : 'Cortex clear'}
            </span>
          </div>

          {/* LOCS 4: Posterior Subcapsular (P) */}
          <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono uppercase text-slate-600">Posterior Subcapsular</span>
              <span className="text-xs font-mono text-slate-400">Scale 0.1 - 5.0</span>
            </div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-3xl font-mono font-bold text-slate-900 tabular-nums">
                {report.locs3.posteriorSubcapsular.toFixed(1)}
              </span>
              <span className="text-xs font-mono text-slate-500">P</span>
            </div>
            <div className="w-full bg-slate-200 rounded-full h-2">
              <div
                className={`h-2 rounded-full ${
                  report.locs3.posteriorSubcapsular >= 2.0 ? 'bg-amber-600' : 'bg-emerald-600'
                }`}
                style={{ width: `${(report.locs3.posteriorSubcapsular / 5.0) * 100}%` }}
              />
            </div>
            <span className="text-xs text-slate-500 block">
              {report.locs3.posteriorSubcapsular >= 2.0 ? 'Posterior polar plaque' : 'Posterior pole clear'}
            </span>
          </div>
        </div>
      </div>

      {/* Clinical Notes & Diagnostic Narrative */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 md:p-8 space-y-3">
        <h2 className="text-lg font-bold text-slate-900 tracking-tight flex items-center gap-2">
          <Sliders className="w-5 h-5 text-sky-700" />
          Clinical Synthesis Narrative
        </h2>
        <p className="text-base text-slate-700 leading-relaxed">
          {report.clinicalNotes}
        </p>
        <div className="pt-2 flex flex-wrap items-center gap-4 text-xs font-mono text-slate-500">
          <span>Grading Framework: LOCS III Standard</span>
          <span aria-hidden="true">·</span>
          <span>Optical Pupil Aperture: 3.5mm Reference</span>
          <span aria-hidden="true">·</span>
          <span>Slit-Lamp Beam Angle: 45° Cross-section</span>
        </div>
      </div>
    </div>
  );
}
