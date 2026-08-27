import { z } from 'zod';

const isoDate = z.string().min(1, 'Date is required').refine((value) => !Number.isNaN(Date.parse(value)), 'Enter a valid date');
const optionalNumber = (min: number, max: number) => z.preprocess((v) => v === '' || v === undefined ? undefined : Number(v), z.number().min(min).max(max).optional());

export const measurementSchema = z.object({
  date: isoDate,
  weightKg: z.coerce.number().min(30, 'Check the weight').max(350, 'Check the weight'),
  waistCm: optionalNumber(30, 250),
  notes: z.string().max(500).optional()
});
export const vitalSchema = z.object({
  date: isoDate,
  systolic: optionalNumber(50, 300),
  diastolic: optionalNumber(30, 200),
  restingHr: optionalNumber(25, 250),
  notes: z.string().max(500).optional()
}).refine((v) => v.systolic !== undefined || v.diastolic !== undefined || v.restingHr !== undefined, { message: 'Enter at least one vital measurement' });
export const nutritionSchema = z.object({
  date: isoDate, name: z.string().min(1).max(80), time: z.string().min(1), foods: z.string().min(1).max(400),
  calories: optionalNumber(0, 10000), proteinG: optionalNumber(0, 500), fiberG: optionalNumber(0, 150), waterMl: z.coerce.number().min(0).max(15000)
});
export const workoutSchema = z.object({
  date: isoDate, workoutName: z.string().min(2).max(100), type: z.enum(['strength', 'cardio', 'walking', 'mobility', 'wrestling', 'sports', 'recovery']),
  durationMinutes: z.coerce.number().min(1).max(600), rpe: optionalNumber(1, 10), notes: z.string().max(500).optional()
});
export const appointmentSchema = z.object({ title: z.string().min(2).max(120), category: z.enum(['medical', 'dental', 'training', 'grooming', 'styling', 'other']), start: isoDate, specialist: z.string().max(100).optional(), location: z.string().max(200).optional(), preparation: z.string().max(1000).optional() });
export type MeasurementInput = z.infer<typeof measurementSchema>;
export type VitalInput = z.infer<typeof vitalSchema>;
export type NutritionInput = z.infer<typeof nutritionSchema>;
export type WorkoutInput = z.infer<typeof workoutSchema>;
export type AppointmentInput = z.infer<typeof appointmentSchema>;
