import { readForecast } from './forecast-input.js';
import { forecastRoot } from './forecast-root.js';
import { forecastReport } from './forecast-report.js';
export function study(raw, outcome, rules) {
  return forecastReport(forecastRoot(outcome, rules, readForecast(raw)));
}
