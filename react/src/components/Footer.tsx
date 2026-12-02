export function Footer() {
  return (
    <footer className="border-t border-line bg-paper-deep/70">
      <div className="mx-auto flex max-w-5xl flex-col gap-2 px-4 py-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p>Educação Financeira · Gustavo Godoy</p>
        <a
          className="inline-flex min-h-11 items-center font-semibold text-pine underline decoration-pine/30 underline-offset-4 hover:decoration-pine focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine"
          href="https://github.com/Godoy94/financialEducation"
        >
          Código no GitHub
        </a>
      </div>
    </footer>
  );
}
