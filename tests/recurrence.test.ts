import { describe, expect, it } from 'vitest';
import { isTaskScheduled } from '../src/utils/recurrence';
import type { RoutineTask } from '../src/types/models';

const task = (recurrence: RoutineTask['recurrence']): RoutineTask => ({ id: 't', principalId: 'p', title: 'Routine', category: 'test', recurrence, time: '08:00', reminderOffsets: [], priority: 'normal', active: true, startDate: '2026-01-01' });
describe('routine recurrence', () => {
  it('supports every N days', () => { const value=task({type:'daily',interval:3}); expect(isTaskScheduled(value,'2026-01-04')).toBe(true); expect(isTaskScheduled(value,'2026-01-05')).toBe(false); });
  it('supports selected weekdays', () => { const value=task({type:'weekdays',days:[1,3,5]}); expect(isTaskScheduled(value,'2026-01-02')).toBe(true); expect(isTaskScheduled(value,'2026-01-03')).toBe(false); });
  it('supports one-time tasks', () => { const value=task({type:'once',date:'2026-02-12'}); expect(isTaskScheduled(value,'2026-02-12')).toBe(true); expect(isTaskScheduled(value,'2026-02-13')).toBe(false); });
  it('does not schedule inactive tasks', () => { const value={...task({type:'daily',interval:1}),active:false}; expect(isTaskScheduled(value,'2026-01-05')).toBe(false); });
});
