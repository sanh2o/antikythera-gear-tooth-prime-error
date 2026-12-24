export function ratioErrorPpm(num, den, trueRatio) {
  const approx = num / den;
  return (Math.abs(approx - trueRatio) / trueRatio) * 1e6;
}
export function driftDays(years = 100, teethError = 0) {
  const baseApprox = (235 + teethError) / 19;
  const trueRatio = 12.368266;
  const monthDiff = Math.abs(baseApprox - trueRatio) * years;
  return monthDiff * 29.53059;
}
