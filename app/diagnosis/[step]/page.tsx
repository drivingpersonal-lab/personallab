import DiagnosisStepClient from './DiagnosisStepClient';

export function generateStaticParams() {
  return Array.from({ length: 16 }, (_, i) => ({ step: String(i + 1) }));
}

export default function DiagnosisStepPage({ params }: { params: { step: string } }) {
  return <DiagnosisStepClient params={params} />;
}
