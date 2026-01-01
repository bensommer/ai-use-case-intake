import IntakeForm from '@/components/IntakeForm';

export default function Home() {
  return (
    <div>
      <div className="mb-8 text-center">
        <h1 className="text-page-title text-bl-slate mb-3">AI Use Case Intake</h1>
        <p className="text-body text-bl-slate-light max-w-2xl mx-auto">
          This framework addresses the intake and qualification gap - ensuring only viable,
          well-defined use cases enter a pilot pipeline.
        </p>
      </div>
      <IntakeForm />
    </div>
  );
}
