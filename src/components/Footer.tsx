export function Footer() {
  return (
    <footer className="border-t border-slate-200/60 dark:border-slate-800/60 mt-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-400 dark:text-slate-500">
        <p>
          FakeCheck <span className="text-brand-blue font-medium">AI</span> — Análise de confiabilidade baseada em critérios objetivos.
        </p>
        <p className="font-mono">
          Os resultados são estimativas e não garantem veracidade.
        </p>
      </div>
    </footer>
  )
}
