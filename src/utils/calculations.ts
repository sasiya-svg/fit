import { differenceInCalendarDays, parseISO, subDays } from 'date-fns';
import type { BodyMeasurement, TaskCompletion } from '../types/models';

export const bmi = (weightKg: number, heightCm: number) => weightKg / ((heightCm / 100) ** 2);
export const waistToHeight = (waistCm: number, heightCm: number) => waistCm / heightCm;
export const weightChangePercent = (startWeight: number, currentWeight: number) => ((startWeight - currentWeight) / startWeight) * 100;
export const mean = (values: number[]) => values.length ? values.reduce((sum, value) => sum + value, 0) / values.length : 0;
export const rollingWeightAverage = (measurements: BodyMeasurement[], endDate: string, days = 7) => {
  const end = parseISO(endDate);
  const start = subDays(end, days - 1);
  return mean(measurements.filter((m) => { const date = parseISO(m.date); return date >= start && date <= end; }).map((m) => m.weightKg));
};
export const weeklyRate = (measurements: BodyMeasurement[]) => {
  if (measurements.length < 2) return 0;
  const sorted = [...measurements].sort((a, b) => a.date.localeCompare(b.date));
  const first = sorted[0]; const last = sorted[sorted.length - 1];
  const days = Math.max(differenceInCalendarDays(parseISO(last.date), parseISO(first.date)), 1);
  return ((last.weightKg - first.weightKg) / days) * 7;
};
export const taskAdherence = (completions: TaskCompletion[]) => {
  const eligible = completions.filter((c) => c.status !== 'skipped');
  return eligible.length ? (eligible.filter((c) => c.status === 'completed').length / eligible.length) * 100 : 0;
};
export const exerciseVolume = (sets?: number, reps?: number, weightKg?: number) => (sets || 0) * (reps || 0) * (weightKg || 0);
export const formatNumber = (value: number, digits = 1) => new Intl.NumberFormat('en-LK', { maximumFractionDigits: digits, minimumFractionDigits: digits }).format(value);
