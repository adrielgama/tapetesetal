export const PRICE_PER_SQUARE_METER = 710

export function calculateQuote(height: number, width: number) {
  const area = (height * width) / 10000
  const estimatedPrice = Math.round(area * PRICE_PER_SQUARE_METER * 100) / 100
  return { height, width, area, estimatedPrice }
}
