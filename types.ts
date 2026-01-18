
export enum View {
  HOME = 'home',
  RECORDS = 'records',
  ALL_RECORDS = 'all_records',
  DISCOVER = 'discover',
  PROFILE = 'profile',
  ASSESSMENTS = 'assessments',
  DIABETES_FLOW = 'diabetes_flow',
  HEART_FLOW = 'heart_flow',
  HEALTH_PATRI = 'health_patri',
  KEY_VITALS = 'key_vitals',
  VITAL_DETAILS = 'vital_details',
  ADD_ENTRY = 'add_entry',
  CONDITIONS = 'conditions',
  ADD_CONDITION = 'add_condition',
  POST_PRANDIAL_GLUCOSE = 'post_prandial_glucose'
}

export interface HealthByte {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
}

export interface Assessment {
  id: string;
  title: string;
  description: string;
  ageRange: string;
  questions: number;
  timeMinutes: number;
  icon: string;
  color: string;
}

/* Added VitalEntry interface to fix import errors and provide type safety across vital-related components */
export interface VitalEntry {
  _id: string;
  type: string;
  value: string;
  date: string;
  time: string;
}
