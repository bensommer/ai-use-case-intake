export default function Footer() {
  return (
    <footer className="bg-bl-slate text-white py-4 mt-auto">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-xs text-gray-400">
            <span className="font-medium text-gray-300">AI Architecture Advisory</span>
            {' '}&bull;{' '}
            AI Use Case Intake Framework
          </p>
          <p className="text-[11px] text-gray-500">
            &copy; {new Date().getFullYear()} Boundary Layer. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
