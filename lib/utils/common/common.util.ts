export async function simulateDelay(ms: number = 2000) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}
