export const SALARY_MULTIPLIER = 3;

const brl = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
});

const DECIMAL_PATTERN = /^[+-]?(?:\d+)(?:\.\d+)?$/;

export type SalaryEstimate = {
  name: string;
  monthlyCost: number;
  suggestedSalary: number;
  costRecognized: boolean;
};

export function displayName(raw: string): string {
  const trimmed = raw.trim();
  return trimmed === "" ? "Visitante" : trimmed;
}

export function parseMonthlyCost(raw: string): { value: number; recognized: boolean } {
  const trimmed = raw.trim();
  if (trimmed === "") {
    return { value: 0, recognized: true };
  }

  const withoutCurrency = trimmed.replace(/\s+/g, "").replace(/^R\$/i, "");
  if (withoutCurrency === "" || withoutCurrency === "+" || withoutCurrency === "-") {
    return { value: 0, recognized: false };
  }

  const normalized = normalizeNumber(withoutCurrency);
  if (!DECIMAL_PATTERN.test(normalized)) {
    return { value: 0, recognized: false };
  }

  const value = Number(normalized);
  if (!Number.isFinite(value)) {
    return { value: 0, recognized: false };
  }

  return { value, recognized: true };
}

export function estimateSalary(nameRaw: string, costRaw: string): SalaryEstimate {
  const parsed = parseMonthlyCost(costRaw);
  return {
    name: displayName(nameRaw),
    monthlyCost: parsed.value,
    suggestedSalary: parsed.value * SALARY_MULTIPLIER,
    costRecognized: parsed.recognized,
  };
}

export function formatBrl(value: number): string {
  return brl.format(Number.isFinite(value) ? value : 0);
}

function normalizeNumber(input: string): string {
  const lastComma = input.lastIndexOf(",");
  const lastDot = input.lastIndexOf(".");
  const hasComma = lastComma !== -1;
  const hasDot = lastDot !== -1;

  if (hasComma && hasDot) {
    if (lastComma > lastDot) {
      return input.replaceAll(".", "").replace(",", ".");
    }
    return input.replaceAll(",", "");
  }

  if (hasComma) {
    const commaCount = input.split(",").length - 1;
    if (commaCount > 1) {
      return input.replaceAll(",", "");
    }
    const fraction = input.slice(lastComma + 1);
    if (fraction.length === 3) {
      return input.replace(",", "");
    }
    return input.replace(",", ".");
  }

  if (hasDot) {
    const dotCount = input.split(".").length - 1;
    if (dotCount > 1) {
      return input.replaceAll(".", "");
    }
    const fraction = input.slice(lastDot + 1);
    if (fraction.length === 3) {
      return input.replace(".", "");
    }
  }

  return input;
}
