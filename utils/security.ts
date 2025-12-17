import { StrengthLevel, PasswordAnalysis } from '../types';

export const calculateStrength = (password: string): PasswordAnalysis => {
  const analysis: PasswordAnalysis = {
    score: 0,
    level: StrengthLevel.WEAK,
    hasLower: /[a-z]/.test(password),
    hasUpper: /[A-Z]/.test(password),
    hasNumber: /[0-9]/.test(password),
    hasSymbol: /[^a-zA-Z0-9]/.test(password),
    hasLength: password.length >= 12,
    feedback: []
  };

  let score = 0;

  if (analysis.hasLength) score += 2;
  else if (password.length >= 8) score += 1;

  if (analysis.hasLower) score += 1;
  if (analysis.hasUpper) score += 1;
  if (analysis.hasNumber) score += 1;
  if (analysis.hasSymbol) score += 1;

  // Cap score at 5 for simplicity in UI mapping, though logic allows 6
  if (score > 5) score = 5;

  analysis.score = score;

  if (score < 3) analysis.level = StrengthLevel.WEAK;
  else if (score < 5) analysis.level = StrengthLevel.MEDIUM;
  else if (password.length >= 14 && score >= 5) analysis.level = StrengthLevel.VERY_STRONG;
  else analysis.level = StrengthLevel.STRONG;

  // Generate Feedback
  if (!analysis.hasLength) analysis.feedback.push("Use at least 12 characters");
  if (!analysis.hasLower) analysis.feedback.push("Add lowercase letters");
  if (!analysis.hasUpper) analysis.feedback.push("Add uppercase letters");
  if (!analysis.hasNumber) analysis.feedback.push("Add numbers");
  if (!analysis.hasSymbol) analysis.feedback.push("Add special characters (@, #, $, etc.)");

  return analysis;
};

export const sha256 = async (message: string): Promise<string> => {
  if (!message) return '';
  // Encode as UTF-8
  const msgBuffer = new TextEncoder().encode(message);
  // Hash the message
  const hashBuffer = await crypto.subtle.digest('SHA-256', msgBuffer);
  // Convert ArrayBuffer to Array
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  // Convert bytes to hex string
  const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
  return hashHex;
};
