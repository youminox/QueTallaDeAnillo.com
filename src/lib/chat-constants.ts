export const CHAT_ENDPOINT =
  "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/quetalladeanillo-chat";

export const OPEN_CHAT_EVENT = "qtda:open-chat";

export function openChat(prompt?: string) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent(OPEN_CHAT_EVENT, { detail: { prompt } }));
}

export function scrollToCalculator(detail?: {
  mode?: "diameter" | "circumference" | "visual" | "table";
}) {
  if (typeof window === "undefined") return;
  if (detail) {
    window.dispatchEvent(new CustomEvent("qtda:calculator-mode", { detail }));
  }
  const el = document.getElementById("calculadora-tallas");
  if (el) {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  } else {
    window.location.href = "/calculadora-tallas/";
  }
}
