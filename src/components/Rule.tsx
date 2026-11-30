import { SALARY_MULTIPLIER } from "../lib/salary";

export function Rule() {
  return (
    <section aria-labelledby="regra-titulo" className="mt-14 grid gap-6 border-t border-line pt-8 sm:grid-cols-[auto_minmax(0,1fr)] sm:items-center">
      <img
        src="/money.svg"
        alt=""
        width={88}
        height={88}
        className="h-20 w-20 rounded-md border border-line bg-card p-2"
      />
      <div>
        <h2 id="regra-titulo" className="font-display text-2xl font-semibold tracking-tight">
          A regra usada aqui
        </h2>
        <p className="mt-2 max-w-2xl leading-relaxed text-muted">
          O salário mensal sugerido é o custo fixo mensal multiplicado por {SALARY_MULTIPLIER}.
          Se o nome ficar em branco, a saudação usa Visitante. Se o custo ficar vazio ou não for
          um número, o cálculo usa zero. Depois de calcular, os campos são esvaziados e Limpar
          apaga também o resultado, como um recarregamento da página.
        </p>
      </div>
    </section>
  );
}
