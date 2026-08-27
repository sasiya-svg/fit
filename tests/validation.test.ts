import { describe, expect, it } from 'vitest';
import { appointmentSchema, measurementSchema, vitalSchema } from '../src/validation/schemas';

describe('record validation', () => {
  it('accepts a valid body measurement', () => expect(measurementSchema.safeParse({date:'2026-01-01',weightKg:108,waistCm:112}).success).toBe(true));
  it('rejects malformed and unreasonable weight', () => expect(measurementSchema.safeParse({date:'not-a-date',weightKg:2}).success).toBe(false));
  it('requires at least one vital value', () => expect(vitalSchema.safeParse({date:'2026-01-01'}).success).toBe(false));
  it('rejects an appointment without a title', () => expect(appointmentSchema.safeParse({title:'',category:'medical',start:'2026-01-01'}).success).toBe(false));
});
