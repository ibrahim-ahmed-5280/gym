/**
 * BMI utilities.
 * BMI = weight (kg) / height (m)^2
 * Adult categories follow the WHO classification. BMI is a screening
 * measure only — it is not a diagnosis of body fatness or health.
 */

export const BMI_CATEGORIES = [
  { id: 'under', label: 'Underweight', min: 0, max: 18.5, color: '#38BDF8', advice: 'A BMI below 18.5 may indicate low body weight. A healthcare professional can help you understand what is right for you.' },
  { id: 'healthy', label: 'Healthy weight', min: 18.5, max: 25, color: '#22C55E', advice: 'Your BMI is within the range generally associated with lower health risk for adults. Keep training and eating well.' },
  { id: 'over', label: 'Overweight', min: 25, max: 30, color: '#F59E0B', advice: 'A BMI of 25–29.9 is classed as overweight. Muscle mass can raise BMI, so consider other measures like waist circumference too.' },
  { id: 'obese', label: 'Obesity', min: 30, max: Infinity, color: '#EF4444', advice: 'A BMI of 30 or above is classed as obesity. A conversation with a healthcare professional is a good next step.' },
]

/** Calculate BMI from metric values. Returns a number with 1 decimal or null. */
export function calculateBMI(heightCm, weightKg) {
  const h = Number(heightCm) / 100
  const w = Number(weightKg)
  if (!h || !w || h <= 0 || w <= 0) return null
  return Math.round((w / (h * h)) * 10) / 10
}

/** Find the adult category for a BMI value */
export function classifyBMI(bmi) {
  if (bmi == null) return null
  return BMI_CATEGORIES.find((c) => bmi >= c.min && bmi < c.max) ?? BMI_CATEGORIES[3]
}

/** Position of a BMI value on a 15–40 scale as a percentage (for the indicator) */
export function bmiScalePosition(bmi, min = 15, max = 40) {
  const clamped = Math.min(Math.max(bmi, min), max)
  return ((clamped - min) / (max - min)) * 100
}

/** Healthy weight range (kg) for a given height in cm */
export function healthyWeightRange(heightCm) {
  const h = Number(heightCm) / 100
  if (!h) return null
  return [Math.round(18.5 * h * h), Math.round(24.9 * h * h)]
}

/** Validate inputs and return an errors object (empty object = valid) */
export function validateBMIInputs({ height, weight }) {
  const errors = {}
  const h = Number(height)
  const w = Number(weight)
  if (height === '' || height == null) errors.height = 'Enter your height.'
  else if (Number.isNaN(h) || h < 100 || h > 250) errors.height = 'Height must be between 100 and 250 cm.'
  if (weight === '' || weight == null) errors.weight = 'Enter your weight.'
  else if (Number.isNaN(w) || w < 30 || w > 300) errors.weight = 'Weight must be between 30 and 300 kg.'
  return errors
}
