import { differenceInCalendarDays, differenceInCalendarWeeks, differenceInCalendarMonths, getDate, getDay, parseISO, startOfWeek } from 'date-fns';
import type { RoutineTask } from '../types/models';

export function isTaskScheduled(task: RoutineTask, dateString: string): boolean {
  if (!task.active) return false;
  const date = parseISO(dateString); const start = parseISO(task.startDate);
  if (date < start || (task.endDate && date > parseISO(task.endDate))) return false;
  const recurrence = task.recurrence;
  if (recurrence.type === 'daily') return differenceInCalendarDays(date, start) % recurrence.interval === 0;
  if (recurrence.type === 'weekdays') return recurrence.days.includes(getDay(date));
  if (recurrence.type === 'weekly') return getDay(date) === recurrence.day && differenceInCalendarWeeks(startOfWeek(date), startOfWeek(start)) % recurrence.interval === 0;
  if (recurrence.type === 'monthly') return getDate(date) === recurrence.day && differenceInCalendarMonths(date, start) % recurrence.interval === 0;
  return dateString.slice(0, 10) === recurrence.date.slice(0, 10);
}

export const scheduledTasksForDate = (tasks: RoutineTask[], date: string) => tasks.filter((task) => isTaskScheduled(task, date)).sort((a, b) => a.time.localeCompare(b.time));
