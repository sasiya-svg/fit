export type Role = 'principal' | 'steward' | 'trainer' | 'nutritionist' | 'clinician' | 'grooming';
export type ISODate = string;
export type AttentionLevel = 'information' | 'attention' | 'urgent';
export type TaskStatus = 'scheduled' | 'completed' | 'skipped' | 'missed';

export interface PrincipalProfile {
  id: string;
  displayName: string;
  sex: 'male' | 'female' | 'other' | 'prefer-not-to-say';
  birthYear: number;
  country: string;
  region: string;
  heightCm: number;
  startingWeightKg: number;
  bloodType?: string;
  backgroundNotes?: string;
  timezone: string;
  units: 'metric' | 'imperial';
  nutritionMode: 'simple' | 'detailed';
  targets: { weightKg?: number; waistCm?: number; sleepHours: number; calories?: number; proteinG: number; fiberG: number; waterMl: number; steps: number };
  privacy: { blurOnResume: boolean; inactivityMinutes: number; hidePhotos: boolean; emailPrivacyMode: boolean };
}

export interface BodyMeasurement {
  id: string; principalId: string; date: ISODate; weightKg: number; waistCm?: number; neckCm?: number; chestCm?: number;
  hipCm?: number; leftArmCm?: number; rightArmCm?: number; leftThighCm?: number; rightThighCm?: number;
  bodyFatPercent?: number; measurementMethod?: string; leanMassKg?: number; fatMassKg?: number; annotation?: string; notes?: string;
}

export interface VitalReading {
  id: string; principalId: string; date: ISODate; systolic?: number; diastolic?: number; restingHr?: number;
  temperatureC?: number; fastingGlucose?: number; glucoseUnit?: string; notes?: string;
}

export interface LabResult {
  id: string; principalId: string; testName: string; value: number; unit: string; referenceLow?: number; referenceHigh?: number;
  date: ISODate; laboratory?: string; clinician?: string; notes?: string; documentAttachment?: string;
}

export interface Meal {
  id: string; name: string; time: string; foods: string; portion?: string; calories?: number; proteinG?: number; carbsG?: number;
  fatG?: number; fiberG?: number; fruitVegetableServings?: number; hungerBefore?: number; fullnessAfter?: number; notes?: string;
}
export interface NutritionLog { id: string; principalId: string; date: ISODate; meals: Meal[]; waterMl: number; adherence: boolean; restaurantMeal?: boolean; sweetDrinks?: number; alcoholUnits?: number; notes?: string }

export interface WorkoutExercise { id: string; name: string; sets?: number; reps?: number; weightKg?: number; rpe?: number; distanceKm?: number; durationMinutes?: number; averageHr?: number; peakHr?: number; notes?: string }
export interface Workout { id: string; principalId: string; workoutName: string; type: 'strength' | 'cardio' | 'walking' | 'mobility' | 'wrestling' | 'sports' | 'recovery'; date: ISODate; durationMinutes: number; exercises: WorkoutExercise[]; rpe?: number; painOrDiscomfort?: string; completed: boolean; notes?: string }

export interface SleepEntry { id: string; principalId: string; date: ISODate; sleepStart: string; sleepEnd: string; durationHours: number; quality: number; energy: number; fatigue: number; soreness: number; stress: number; restingHr?: number; notes?: string }

export type Recurrence =
  | { type: 'daily'; interval: number }
  | { type: 'weekdays'; days: number[] }
  | { type: 'weekly'; interval: number; day: number }
  | { type: 'monthly'; interval: number; day: number }
  | { type: 'once'; date: ISODate };
export interface RoutineTask { id: string; principalId: string; title: string; category: string; description?: string; recurrence: Recurrence; time: string; reminderOffsets: number[]; priority: 'low' | 'normal' | 'high'; estimatedDuration?: number; assignedTo?: string; active: boolean; startDate: ISODate; endDate?: ISODate; instructions?: string }
export interface TaskCompletion { id: string; principalId: string; taskId: string; date: ISODate; status: TaskStatus; completedAt?: ISODate; skipReason?: string; notes?: string }

export interface Appointment { id: string; principalId: string; title: string; category: 'medical' | 'dental' | 'training' | 'grooming' | 'styling' | 'other'; specialist?: string; location?: string; start: ISODate; end?: ISODate; reminders: number[]; preparation?: string; followUp?: string; notes?: string }
export interface GroomingEntry { id: string; principalId: string; date: ISODate; category: 'haircut' | 'beard' | 'nails' | 'shaving' | 'inventory' | 'dental' | 'other'; title: string; provider?: string; style?: string; inventoryLevel?: number; notes?: string }
export interface SkinEntry { id: string; principalId: string; date: ISODate; period: 'AM' | 'PM'; products: string[]; completed: boolean; irritation: number; dryness: number; breakouts: number; notes?: string }
export interface WardrobeItem { id: string; principalId: string; item: string; category: string; brand?: string; size: string; color: string; fit: 'fits' | 'slightly-loose' | 'too-loose' | 'slightly-tight' | 'too-tight' | 'needs-tailoring' | 'retired'; purchaseDate?: ISODate; tailoring?: string; wardrobePhase: 'transformation' | 'stable'; notes?: string }
export interface PublicEvent { id: string; principalId: string; title: string; type: string; start: ISODate; location?: string; importance: 'standard' | 'important' | 'critical'; checklist: { id: string; title: string; dueDate: ISODate; completed: boolean }[]; appearanceNotes?: string; presentationNotes?: string }
export interface Specialist { id: string; principalId: string; name: string; role: Exclude<Role, 'principal' | 'steward'>; email?: string; phone?: string; organization?: string; permissions: Permission; active: boolean; notes?: string }
export interface Permission { body: boolean; nutrition: boolean; training: boolean; recovery: boolean; vitals: boolean; labs: boolean; medicalDocuments: boolean; skin: boolean; skinPhotos: boolean; grooming: boolean; wardrobe: boolean; publicImage: boolean }
export interface AuditEvent { id: string; principalId: string; actorId: string; actorRole: Role; action: 'create' | 'update' | 'delete' | 'view-sensitive' | 'export' | 'permission-change'; resourceType: string; resourceId: string; timestamp: ISODate; summary: string }
export interface MediaRecord { id: string; principalId: string; date: ISODate; category: 'front' | 'left' | 'right' | 'back' | 'face-front' | 'face-side' | 'formal' | 'casual' | 'document'; storagePath: string; weightKg?: number; waistCm?: number; notes?: string; sensitive: boolean }
export interface Notification { id: string; principalId: string; type: 'routine' | 'appointment' | 'health' | 'grooming' | 'event' | 'system'; level: AttentionLevel; title: string; message: string; status: 'unread' | 'read' | 'dismissed' | 'resolved'; createdAt: ISODate; link?: string }
export interface Goal { id: string; principalId: string; category: 'body' | 'fitness' | 'nutrition' | 'sleep' | 'health' | 'grooming' | 'skin' | 'wardrobe' | 'presentation'; title: string; target: number | string; metric: string; deadline?: ISODate; status: 'active' | 'achieved' | 'paused'; notes?: string }
export interface WeeklyReport { id: string; principalId: string; periodStart: ISODate; periodEnd: ISODate; averageWeight?: number; weightChange?: number; waistCm?: number; averageSleep?: number; workoutsCompleted: number; cardioMinutes: number; nutritionAdherence: number; averageProtein?: number; routineAdherence: number; missedTasks: string[]; upcomingAppointments: Appointment[]; narrative: string }

export interface AppData {
  profile: PrincipalProfile;
  measurements: BodyMeasurement[];
  vitals: VitalReading[];
  labs: LabResult[];
  nutrition: NutritionLog[];
  workouts: Workout[];
  sleep: SleepEntry[];
  tasks: RoutineTask[];
  completions: TaskCompletion[];
  appointments: Appointment[];
  grooming: GroomingEntry[];
  skin: SkinEntry[];
  wardrobe: WardrobeItem[];
  events: PublicEvent[];
  specialists: Specialist[];
  media: MediaRecord[];
  notifications: Notification[];
  goals: Goal[];
  audit: AuditEvent[];
}
