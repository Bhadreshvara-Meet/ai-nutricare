export type Language = 'en' | 'hi' | 'gu' | 'te';

export interface HealthMetrics {
  glucose: number;
  bloodPressure: number;
  cholesterol: number;
  bmi: number;
  age: number;
  insulin: number;
}

export interface PredictionResult {
  hasDiabetes: boolean;
  diabetesProbability: number;
  riskHeartDisease: boolean;
  heartRiskProbability: number;
  criticalAlerts: string[];
}

export interface MealOption {
  name: string;
  calories: number;
  why: string; // "Why this food?"
}

export interface DailyPlan {
  day: string;
  breakfast: MealOption;
  breakfastAlt: MealOption;
  lunch: MealOption;
  lunchAlt: MealOption;
  snack: MealOption;
  snackAlt: MealOption;
  dinner: MealOption;
  dinnerAlt: MealOption;
}

export interface DietPlanFull {
  confidenceScore: number;
  recommendations: string[];
  weeklyPlan: DailyPlan[];
}

export interface GroceryItem {
  category: string;
  items: string[];
}