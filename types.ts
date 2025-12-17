export enum StrengthLevel {
  WEAK = 'Weak',
  MEDIUM = 'Medium',
  STRONG = 'Strong',
  VERY_STRONG = 'Very Strong'
}

export interface PasswordAnalysis {
  score: number; // 0 to 5
  level: StrengthLevel;
  hasLower: boolean;
  hasUpper: boolean;
  hasNumber: boolean;
  hasSymbol: boolean;
  hasLength: boolean;
  feedback: string[];
}
