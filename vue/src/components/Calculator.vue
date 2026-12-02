<script setup lang="ts">
import { computed, nextTick, ref, useId, watch } from "vue";
import { estimateSalary, formatBrl, SALARY_MULTIPLIER, type SalaryEstimate } from "../lib/salary";

const name = ref("");
const cost = ref("");
const result = ref<SalaryEstimate | null>(null);
const nameInput = ref<HTMLInputElement | null>(null);
const resultRegion = ref<HTMLElement | null>(null);
const shouldFocusResult = ref(false);
const nameId = useId();
const costId = useId();
const helpId = useId();

const salaryLabel = computed(() => (result.value ? formatBrl(result.value.suggestedSalary) : ""));

watch(result, async () => {
  if (!shouldFocusResult.value) {
    return;
  }
  await nextTick();
  resultRegion.value?.focus();
  shouldFocusResult.value = false;
});

function onSubmit(event: Event) {
  event.preventDefault();
  shouldFocusResult.value = true;
  result.value = estimateSalary(name.value, cost.value);
  name.value = "";
  cost.value = "";
}

function onClear() {
  name.value = "";
  cost.value = "";
  result.value = null;
  nameInput.value?.focus();
}
</script>

<template>
  <section
    aria-labelledby="calculadora-titulo"
    class="rounded-lg border border-line bg-card px-5 py-6 shadow-[0_24px_50px_-28px_rgba(16,40,30,0.55)] sm:px-6"
  >
    <div class="flex items-start justify-between gap-4">
      <h2 id="calculadora-titulo" class="font-display text-2xl font-semibold tracking-tight">Calcular</h2>
      <p class="rounded-full border border-line px-3 py-1 text-sm font-semibold text-pine">
        × {{ SALARY_MULTIPLIER }}
      </p>
    </div>

    <form class="mt-5" novalidate @submit="onSubmit">
      <div class="grid gap-4">
        <div>
          <label :for="nameId" class="block text-sm font-semibold">Nome</label>
          <input
            :id="nameId"
            ref="nameInput"
            v-model="name"
            name="nome"
            type="text"
            autocomplete="name"
            placeholder="Qual seu nome?"
            class="mt-1.5 min-h-12 w-full rounded-md border border-line bg-paper px-3 text-base text-ink outline-none placeholder:text-muted/80 focus-visible:border-pine focus-visible:ring-2 focus-visible:ring-pine/30"
          />
          <p class="mt-1.5 text-sm text-muted">Em branco, a saudação usa Visitante.</p>
        </div>

        <div>
          <label :for="costId" class="block text-sm font-semibold">
            Custo fixo mensal
            <span class="sr-only"> em reais</span>
          </label>
          <div class="relative mt-1.5">
            <span
              aria-hidden="true"
              class="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-sm font-semibold text-muted"
            >
              R$
            </span>
            <input
              :id="costId"
              v-model="cost"
              name="custoFixo"
              type="text"
              inputmode="decimal"
              autocomplete="off"
              placeholder="Custo fixo mensal?"
              :aria-describedby="helpId"
              class="min-h-12 w-full rounded-md border border-line bg-paper py-2 pr-3 pl-12 text-base text-ink outline-none placeholder:text-muted/80 focus-visible:border-pine focus-visible:ring-2 focus-visible:ring-pine/30"
            />
          </div>
          <p :id="helpId" class="mt-1.5 text-sm text-muted">
            Ex.: 2.500,00 ou 2500.50. O salário sugerido é este valor vezes {{ SALARY_MULTIPLIER }}.
          </p>
        </div>
      </div>

      <div class="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
        <button
          type="submit"
          class="min-h-12 rounded-md bg-pine px-4 text-base font-semibold text-paper transition-colors hover:bg-moss focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine"
        >
          Calcular
        </button>
        <button
          type="button"
          class="min-h-12 rounded-md border border-line bg-transparent px-4 text-base font-semibold text-ink transition-colors hover:bg-paper-deep focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine"
          @click="onClear"
        >
          Limpar
        </button>
      </div>
    </form>

    <div class="mt-6 border-t border-dashed border-line pt-5">
      <div
        v-if="result"
        ref="resultRegion"
        tabindex="-1"
        role="region"
        aria-label="Resultado do cálculo"
        class="rounded-md bg-paper px-4 py-4 outline-none focus-visible:ring-2 focus-visible:ring-pine"
      >
        <p class="text-lg leading-snug">
          Olá, {{ result.name }},
          <br />
          seu salário mensal deveria ser {{ salaryLabel }}
        </p>
        <p aria-hidden="true" class="mt-3 font-display text-4xl font-semibold tracking-tight text-pine">
          {{ salaryLabel }}
        </p>
        <dl class="mt-4 grid grid-cols-2 gap-3 border-t border-line pt-3 text-sm">
          <div>
            <dt class="text-muted">Custo fixo considerado</dt>
            <dd class="font-semibold">{{ formatBrl(result.monthlyCost) }}</dd>
          </div>
          <div>
            <dt class="text-muted">Multiplicador</dt>
            <dd class="font-semibold">× {{ SALARY_MULTIPLIER }}</dd>
          </div>
        </dl>
        <p v-if="!result.costRecognized" class="mt-3 text-sm text-danger" role="note">
          Não foi possível ler o custo informado, então o cálculo usou {{ formatBrl(0) }}.
        </p>
      </div>
      <p v-else class="text-sm leading-relaxed text-muted">
        O resultado aparece aqui. Informe o custo fixo mensal e escolha Calcular.
      </p>
    </div>
  </section>
</template>
