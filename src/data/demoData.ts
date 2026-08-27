import { addDays, format, subDays } from 'date-fns';
import type { AppData, BodyMeasurement, NutritionLog, RoutineTask, SleepEntry, VitalReading, Workout } from '../types/models';

const principalId = 'demo-principal';
const today = new Date();
const day = (offset: number) => format(addDays(today, offset), 'yyyy-MM-dd');
const id = (prefix: string, index: number) => `${prefix}-${index}`;

const measurements: BodyMeasurement[] = Array.from({ length: 85 }, (_, index) => ({
  id: id('measure', index), principalId, date: format(subDays(today, 84 - index), 'yyyy-MM-dd'),
  weightKg: Number((108 - index * 0.065 + Math.sin(index / 3) * 0.35).toFixed(1)),
  waistCm: index % 7 === 0 ? Number((113 - index * 0.055).toFixed(1)) : undefined,
  annotation: index === 44 ? 'Travel' : undefined
}));

const sleep: SleepEntry[] = Array.from({ length: 35 }, (_, index) => ({
  id: id('sleep', index), principalId, date: format(subDays(today, 34 - index), 'yyyy-MM-dd'), sleepStart: '23:00', sleepEnd: '06:35',
  durationHours: Number((7.1 + Math.sin(index / 2) * 0.55).toFixed(1)), quality: 3 + (index % 3), energy: 3 + ((index + 1) % 3), fatigue: 2 + (index % 3), soreness: 2, stress: 2 + ((index + 2) % 3), restingHr: 64 - Math.floor(index / 14)
}));

const nutrition: NutritionLog[] = Array.from({ length: 21 }, (_, index) => ({
  id: id('nutrition', index), principalId, date: format(subDays(today, 20 - index), 'yyyy-MM-dd'), waterMl: 2200 + (index % 4) * 250, adherence: index % 6 !== 0,
  meals: [
    { id: `${id('meal', index)}-1`, name: 'Breakfast', time: '08:00', foods: 'Eggs, red rice and mallung', calories: 520, proteinG: 32, fiberG: 7 },
    { id: `${id('meal', index)}-2`, name: 'Lunch', time: '12:30', foods: 'Rice, fish curry, dhal and vegetables', calories: 760, proteinG: 47, fiberG: 12 },
    { id: `${id('meal', index)}-3`, name: 'Dinner', time: '19:30', foods: 'Chicken, vegetable curry and curd', calories: 650, proteinG: 53, fiberG: 8 }
  ]
}));

const workouts: Workout[] = Array.from({ length: 24 }, (_, index) => ({
  id: id('workout', index), principalId, workoutName: index % 2 ? 'Athletic strength' : 'Zone 2 conditioning', type: index % 2 ? 'strength' : 'cardio',
  date: format(subDays(today, 55 - index * 2), 'yyyy-MM-dd'), durationMinutes: index % 2 ? 58 : 38, rpe: index % 2 ? 7 : 5, completed: true,
  exercises: index % 2 ? [{ id: `ex-${index}`, name: 'Goblet squat', sets: 4, reps: 8, weightKg: 32 }] : [{ id: `ex-${index}`, name: 'Cycling', durationMinutes: 38, averageHr: 136 }]
}));

const vitals: VitalReading[] = [
  { id: 'vital-1', principalId, date: day(-14), systolic: 128, diastolic: 82, restingHr: 65 },
  { id: 'vital-2', principalId, date: day(-7), systolic: 125, diastolic: 80, restingHr: 63 },
  { id: 'vital-3', principalId, date: day(-1), systolic: 124, diastolic: 79, restingHr: 62 }
];

const tasks: RoutineTask[] = [
  ['Morning weight', 'Body', '06:35'], ['Water & outdoor light', 'Recovery', '06:40'], ['Morning hygiene', 'Grooming', '07:10'],
  ['AM skincare', 'Skin', '07:20'], ['Broad-spectrum sunscreen', 'Skin', '07:25'], ['Breakfast / meal log', 'Nutrition', '08:00'],
  ['Movement break', 'Training', '10:30'], ['Lunch / meal log', 'Nutrition', '12:30'], ['Hydration check', 'Nutrition', '15:00'],
  ['Training session', 'Training', '17:30'], ['PM skincare', 'Skin', '21:30'], ['Evening dental routine', 'Dental', '21:35'],
  ['Prepare clothing for tomorrow', 'Wardrobe', '22:00'], ['Wind down', 'Recovery', '22:30']
].map(([title, category, time], index) => ({ id: id('task', index), principalId, title, category, time, recurrence: { type: 'daily', interval: 1 }, reminderOffsets: [10], priority: index === 9 ? 'high' : 'normal', active: true, startDate: day(-90) })) as RoutineTask[];

tasks.push(
  { id: 'task-weekly-nails', principalId, title: 'Nail care check', category: 'Grooming', time: '18:00', recurrence: { type: 'weekdays', days: [0] }, reminderOffsets: [60], priority: 'normal', active: true, startDate: day(-90) },
  { id: 'task-weekly-review', principalId, title: 'Weekly stewardship review', category: 'Reports', time: '20:00', recurrence: { type: 'weekdays', days: [0] }, reminderOffsets: [30], priority: 'high', active: true, startDate: day(-90) },
  { id: 'task-monthly-photo', principalId, title: 'Standardised progress photographs', category: 'Body', time: '08:00', recurrence: { type: 'monthly', interval: 1, day: 1 }, reminderOffsets: [1440], priority: 'normal', active: true, startDate: day(-90) }
);

export const createDemoData = (): AppData => ({
  profile: {
    id: principalId, displayName: 'Principal', sex: 'male', birthYear: 2001, country: 'Sri Lanka', region: 'South Asian / Sri Lankan', heightCm: 182.9,
    startingWeightKg: 108, bloodType: 'B+', backgroundNotes: 'Former competitive wrestler; professional office environment.', timezone: 'Asia/Colombo', units: 'metric', nutritionMode: 'detailed',
    targets: { weightKg: 100, waistCm: 100, sleepHours: 7.5, calories: 2400, proteinG: 170, fiberG: 30, waterMl: 3000, steps: 8000 },
    privacy: { blurOnResume: true, inactivityMinutes: 15, hidePhotos: true, emailPrivacyMode: true }
  },
  measurements, vitals, nutrition, workouts, sleep, tasks, completions: tasks.slice(0, 9).map((task, index) => ({ id: `completion-${index}`, principalId, taskId: task.id, date: day(0), status: index < 5 ? 'completed' : 'scheduled', completedAt: index < 5 ? new Date().toISOString() : undefined })),
  labs: [{ id: 'lab-demo-1', principalId, testName: 'Example laboratory value', value: 5.1, unit: 'unit from laboratory', date: day(-32), notes: 'DEMO DATA — reference range intentionally not invented.' }],
  appointments: [
    { id: 'appointment-1', principalId, title: 'Dental examination', category: 'dental', specialist: 'Approved dental clinic', start: `${day(3)}T16:00:00+05:30`, reminders: [1440, 120], preparation: 'Bring relevant dental records.' },
    { id: 'appointment-2', principalId, title: 'Training review', category: 'training', specialist: 'Strength coach', start: `${day(7)}T17:30:00+05:30`, reminders: [1440] }
  ],
  grooming: [{ id: 'groom-1', principalId, date: day(-18), category: 'haircut', title: 'Haircut', provider: 'Preferred barber', style: 'Professional, short sides', notes: 'Next review in 3–4 weeks.' }],
  skin: Array.from({ length: 14 }, (_, index) => ({ id: id('skin', index), principalId, date: format(subDays(today, 6 - Math.floor(index / 2)), 'yyyy-MM-dd'), period: index % 2 ? 'PM' : 'AM', products: index % 2 ? ['Cleanser', 'Moisturizer'] : ['Moisturizer', 'Sunscreen'], completed: index % 9 !== 0, irritation: 0, dryness: 1, breakouts: 0 })),
  wardrobe: [
    { id: 'wardrobe-1', principalId, item: 'Navy two-piece suit', category: 'Suits', brand: 'Tailored', size: 'Current fitting', color: 'Navy', fit: 'slightly-loose', wardrobePhase: 'transformation', tailoring: 'Review after next 5 cm waist change.' },
    { id: 'wardrobe-2', principalId, item: 'White formal shirt', category: 'Formal shirts', size: '17 / 34', color: 'White', fit: 'fits', wardrobePhase: 'transformation' }
  ],
  events: [{ id: 'event-1', principalId, title: 'Executive presentation', type: 'Presentation', start: `${day(12)}T09:00:00+05:30`, importance: 'important', checklist: [
    { id: 'event-check-1', title: 'Confirm outfit and tailoring', dueDate: day(5), completed: false },
    { id: 'event-check-2', title: 'Presentation rehearsal', dueDate: day(9), completed: false },
    { id: 'event-check-3', title: 'Prepare documents and shoes', dueDate: day(11), completed: false }
  ], presentationNotes: 'Calm pace, open posture, concise opening.' }],
  specialists: [{ id: 'specialist-1', principalId, name: 'Strength Coach', role: 'trainer', active: true, permissions: { body: true, nutrition: false, training: true, recovery: true, vitals: false, labs: false, medicalDocuments: false, skin: false, skinPhotos: false, grooming: false, wardrobe: false, publicImage: false } }],
  media: [],
  notifications: [
    { id: 'notification-1', principalId, type: 'grooming', level: 'information', title: 'Haircut window approaching', message: 'Your configurable 3–4 week haircut window begins soon.', status: 'unread', createdAt: new Date().toISOString(), link: '/grooming' },
    { id: 'notification-2', principalId, type: 'appointment', level: 'attention', title: 'Dental appointment this week', message: 'Review the preparation notes for the upcoming appointment.', status: 'unread', createdAt: new Date().toISOString(), link: '/calendar' }
  ],
  goals: [
    { id: 'goal-1', principalId, category: 'body', title: 'First transformation milestone', target: 103, metric: 'kg', status: 'active', notes: 'Reassess strength, waist, energy and fitness at the milestone.' },
    { id: 'goal-2', principalId, category: 'fitness', title: 'Consistent cardiovascular work', target: 150, metric: 'minutes / week', status: 'active' },
    { id: 'goal-3', principalId, category: 'sleep', title: 'Sleep consistency', target: 7.5, metric: 'hours / night', status: 'active' }
  ],
  audit: []
});
