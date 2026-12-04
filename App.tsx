import { useState } from 'react';
import { Header } from './components/Header';
import { ImageUploader } from './components/ImageUploader';
import { LoadingScanner } from './components/LoadingScanner';
import { DiagnosticReport } from './components/DiagnosticReport';
import { StandardsModal } from './components/StandardsModal';
import { analyzeCataractImage } from './services/cataractEngine';
import { CataractReport, SampleCase } from './types/cataract';

type AppState = 'idle' | 'scanning' | 'report';

export default function App() {
  const [appState, setAppState] = useState<AppState>('idle');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [selectedFileName, setSelectedFileName] = useState<string>('ocular_scan.jpg');
  const [selectedSampleId, setSelectedSampleId] = useState<string | undefined>(undefined);
  const [selectedFileSize, setSelectedFileSize] = useState<number | undefined>(undefined);
  const [report, setReport] = useState<CataractReport | null>(null);
  const [activeModalTab, setActiveModalTab] = useState<'standards' | 'samples' | 'methodology' | null>(null);

  const handleImageSelected = (
    dataUrl: string,
    fileName: string,
    sampleId?: string,
    fileSize?: number
  ) => {
    setSelectedImage(dataUrl);
    setSelectedFileName(fileName);
    setSelectedSampleId(sampleId);
    setSelectedFileSize(fileSize);
    setAppState('scanning');
  };

  const handleScanComplete = async () => {
    if (!selectedImage) return;
    try {
      const generatedReport = await analyzeCataractImage(
        selectedImage,
        selectedFileName,
        selectedSampleId,
        selectedFileSize
      );
      setReport(generatedReport);
      setAppState('report');
    } catch {
      // In unlikely event of failure, return to idle
      setAppState('idle');
    }
  };

  const handleReset = () => {
    setSelectedImage(null);
    setSelectedSampleId(undefined);
    setReport(null);
    setAppState('idle');
  };

  const handleReanalyze = () => {
    if (selectedImage) {
      setAppState('scanning');
    }
  };

  const handleSelectSample = (sample: SampleCase) => {
    handleImageSelected(sample.imageUrl, `${sample.id}.svg`, sample.id, 450000);
  };

  const handleNavigateSection = (sectionId: string) => {
    if (sectionId === 'workspace') {
      setActiveModalTab(null);
    } else if (sectionId === 'standards') {
      setActiveModalTab('standards');
    } else if (sectionId === 'samples') {
      setActiveModalTab('samples');
    } else if (sectionId === 'methodology') {
      setActiveModalTab('methodology');
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      {/* Top Bar Contract Navigation */}
      <Header
        onReset={handleReset}
        onNavigateSection={handleNavigateSection}
        activeSection={activeModalTab || 'workspace'}
      />

      {/* Main Workspace Stage */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-10">
        {appState === 'idle' && (
          <ImageUploader
            onImageSelected={handleImageSelected}
            isLoading={false}
          />
        )}

        {appState === 'scanning' && selectedImage && (
          <LoadingScanner
            imageUrl={selectedImage}
            onComplete={handleScanComplete}
          />
        )}

        {appState === 'report' && report && (
          <DiagnosticReport
            report={report}
            onReset={handleReset}
            onReanalyze={handleReanalyze}
          />
        )}
      </main>

      {/* Standard Modal Dialog */}
      <StandardsModal
        activeTab={activeModalTab}
        onClose={() => setActiveModalTab(null)}
        onSelectSample={handleSelectSample}
      />

      {/* Quiet, Human Product Team Footer (Zero-slop compliant) */}
      <footer className="border-t border-slate-200 bg-white py-6 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            <span className="font-semibold text-slate-700">Mini Project</span>
            <span className="mx-2" aria-hidden="true">·</span>
            <span>Anterior Segment & Crystalline Lens Screening Workspace</span>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={() => setActiveModalTab('standards')}
              className="hover:text-slate-800 transition-colors"
            >
              LOCS III Standards
            </button>
            <button
              onClick={() => setActiveModalTab('methodology')}
              className="hover:text-slate-800 transition-colors"
            >
              Methodology
            </button>
            <button
              onClick={() => setActiveModalTab('samples')}
              className="hover:text-slate-800 transition-colors"
            >
              Samples
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
