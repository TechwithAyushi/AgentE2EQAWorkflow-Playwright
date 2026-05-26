export function nowISO() {
  return new Date().toISOString();
}

export async function safeClick(locator) {
  try {
    await locator.click();
  } catch (e) {
    // swallow for optional elements
  }
}
