export function formatMoney(n: number | string) {
  return n.toLocaleString("ru-RU") + " ₽";
}
