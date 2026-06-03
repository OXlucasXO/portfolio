import { Button } from './components/ui/button';

export default function App() {
  return (
    <div className="p-12 max-w-2xl mx-auto space-y-8 bg-slate-50 min-h-screen">
      <header className="border-b pb-4">
        <h1 className="text-xl font-bold text-slate-800">Figma Component Workbench</h1>
        <p className="text-sm text-slate-500">Inspect states, margins, padding variables, and active scales.</p>
      </header>

      {/* Row 1: Default Spec */}
      <div className="p-4 bg-white rounded-xl border border-slate-200 space-y-2">
        <span className="text-xs font-mono text-slate-400 block">Default Variant (Figma Spec)</span>
        <Button>
          <span>Save Session</span>
        </Button>
      </div>

      {/* Row 2: Overridden Padding Variable */}
      <div className="p-4 bg-white rounded-xl border border-slate-200 space-y-2">
        <span className="text-xs font-mono text-slate-400 block">Custom Dynamic Padding (--Padding: 48px)</span>
        <Button style={{ '--Padding': '48px' } as React.CSSProperties}>
          <span>Dynamic Width Button</span>
        </Button>
      </div>

      {/* Row 3: Secondary State */}
      <div className="p-4 bg-white rounded-xl border border-slate-200 space-y-2">
        <span className="text-xs font-mono text-slate-400 block">Secondary Variant</span>
        <Button variant="secondary">
          <span>Cancel Session</span>
        </Button>
      </div>
    </div>
  );
}