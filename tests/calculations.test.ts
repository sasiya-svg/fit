import { describe, expect, it } from 'vitest';
import { bmi, mean, rollingWeightAverage, taskAdherence, waistToHeight, weightChangePercent } from '../src/utils/calculations';
import type { BodyMeasurement, TaskCompletion } from '../src/types/models';

describe('health-safe calculations', () => {
  it('calculates BMI from canonical metric values', () => expect(bmi(108, 182.9)).toBeCloseTo(32.28, 1));
  it('calculates waist-to-height ratio', () => expect(waistToHeight(100, 182.9)).toBeCloseTo(.547, 2));
  it('calculates body-weight change percentage as reduction', () => expect(weightChangePercent(108, 103)).toBeCloseTo(4.63, 1));
  it('returns zero for an empty mean without fabricating data', () => expect(mean([])).toBe(0));
  it('averages only measurements inside the selected window', () => {
    const values: BodyMeasurement[] = [
      { id: '1', principalId: 'p', date: '2026-01-01', weightKg: 100 },
      { id: '2', principalId: 'p', date: '2026-01-08', weightKg: 98 },
      { id: '3', principalId: 'p', date: '2026-01-14', weightKg: 96 }
    ];
    expect(rollingWeightAverage(values, '2026-01-14', 7)).toBe(97);
  });
  it('keeps skipped-with-reason separate from eligible adherence', () => {
    const values: TaskCompletion[] = [
      { id: '1', principalId: 'p', taskId: 'a', date: '2026-01-01', status: 'completed' },
      { id: '2', principalId: 'p', taskId: 'b', date: '2026-01-01', status: 'missed' },
      { id: '3', principalId: 'p', taskId: 'c', date: '2026-01-01', status: 'skipped', skipReason: 'Travel' }
    ];
    expect(taskAdherence(values)).toBe(50);
  });
});
