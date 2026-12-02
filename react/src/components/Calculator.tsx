import { FormEvent, useEffect, useId, useRef, useState } from "react";
import { estimateSalary, formatBrl, SALARY_MULTIPLIER, type SalaryEstimate } from "../lib/salary";

export function Calculator() {
  const [name, setName] = useState("");
  const [cost, setCost] = useState("");
  const [result, setResult] = useState<SalaryEstimate | null>(null);
  const nameId = useId();
  const costId = useId();
  const helpId = useId();
  const nameRef = useRef<HTMLInputElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);
  const shouldFocusResult = useRef(false);

  useEffect(() => {
    if (!shouldFocusResult.current || !resultRef.current) {
      return;
    }
    resultRef.current.focus();
    shouldFocusResult.current = false;
  }, [result]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    shouldFocusResult.current = true;
    setResult(estimateSalary(name, cost));
    setName("");
    setCost("");
  }

  function handleClear() {
    setName("");
    setCost("");
    setResult(null);
    nameRef.current?.focus();
  }

  const salaryLabel = result ? formatBrl(result.suggestedSalary) : "";

  return (
    <section
      aria-labelledby="calculadora-titulo"
      className="rounded-lg border border-line bg-card px-5 py-6 shadow-[0_24px_50px_-28px_rgba(16,40,30,0.55)] sm:px-6"
    >
      <div className="flex items-start justify-between gap-4">
        <h2 id="calculadora-titulo" className="font-display text-2xl font-semibold tracking-tight">
          Calcular
        </h2>
        <p className="rounded-full border border-line px-3 py-1 text-sm font-semibold text-pine">
          × {SALARY_MULTIPLIER}
        </p>
      </div>

      <form className="mt-5" onSubmit={handleSubmit} noValidate>
        <div className="grid gap-4">
          <div>
            <label htmlFor={nameId} className="block text-sm font-semibold">
              Nome
            </label>
            <input
              ref={nameRef}
              id={nameId}
              name="nome"
              type="text"
              autoComplete="name"
              placeholder="Qual seu nome?"
              value={name}
              onChange={(event) => {
                setName(event.target.value);
              }}
              className="mt-1.5 min-h-12 w-full rounded-md border border-line bg-paper px-3 text-base text-ink outline-none placeholder:text-muted/80 focus-visible:border-pine focus-visible:ring-2 focus-visible:ring-pine/30"
            />
            <p className="mt-1.5 text-sm text-muted">Em branco, a saudação usa Visitante.</p>
          </div>

          <div>
            <label htmlFor={costId} className="block text-sm font-semibold">
              Custo fixo mensal
              <span className="sr-only"> em reais</span>
            </label>
            <div className="relative mt-1.5">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-sm font-semibold text-muted"
              >
                R$
              </span>
              <input
                id={costId}
                name="custoFixo"
                type="text"
                inputMode="decimal"
                autoComplete="off"
                placeholder="Custo fixo mensal?"
                aria-describedby={helpId}
                value={cost}
                onChange={(event) => {
                  setCost(event.target.value);
                }}
                className="min-h-12 w-full rounded-md border border-line bg-paper py-2 pr-3 pl-12 text-base text-ink outline-none placeholder:text-muted/80 focus-visible:border-pine focus-visible:ring-2 focus-visible:ring-pine/30"
              />
            </div>
            <p id={helpId} className="mt-1.5 text-sm text-muted">
              Ex.: 2.500,00 ou 2500.50. O salário sugerido é este valor vezes {SALARY_MULTIPLIER}.
            </p>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <button
            type="submit"
            className="min-h-12 rounded-md bg-pine px-4 text-base font-semibold text-paper transition-colors hover:bg-moss focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine"
          >
            Calcular
          </button>
          <button
            type="button"
            onClick={handleClear}
            className="min-h-12 rounded-md border border-line bg-transparent px-4 text-base font-semibold text-ink transition-colors hover:bg-paper-deep focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine"
          >
            Limpar
          </button>
        </div>
      </form>

      <div className="mt-6 border-t border-dashed border-line pt-5">
        {result ? (
          <div
            ref={resultRef}
            tabIndex={-1}
            role="region"
            aria-label="Resultado do cálculo"
            className="rounded-md bg-paper px-4 py-4 outline-none focus-visible:ring-2 focus-visible:ring-pine"
          >
            <p className="text-lg leading-snug">
              Olá, {result.name},
              <br />
              seu salário mensal deveria ser {salaryLabel}
            </p>
            <p aria-hidden="true" className="mt-3 font-display text-4xl font-semibold tracking-tight text-pine">
              {salaryLabel}
            </p>
            <dl className="mt-4 grid grid-cols-2 gap-3 border-t border-line pt-3 text-sm">
              <div>
                <dt className="text-muted">Custo fixo considerado</dt>
                <dd className="font-semibold">{formatBrl(result.monthlyCost)}</dd>
              </div>
              <div>
                <dt className="text-muted">Multiplicador</dt>
                <dd className="font-semibold">× {SALARY_MULTIPLIER}</dd>
              </div>
            </dl>
            {result.costRecognized ? null : (
              <p className="mt-3 text-sm text-danger" role="note">
                Não foi possível ler o custo informado, então o cálculo usou {formatBrl(0)}.
              </p>
            )}
          </div>
        ) : (
          <p className="text-sm leading-relaxed text-muted">
            O resultado aparece aqui. Informe o custo fixo mensal e escolha Calcular.
          </p>
        )}
      </div>
    </section>
  );
}
