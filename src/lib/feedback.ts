import { HttpError } from './http';

export interface Feedback { name: string; email: string; subject: string; message: string; rating: number }

export function validateFeedback(value: unknown): Feedback {
  if (!value || typeof value !== 'object') throw new HttpError(400, 'Please complete the feedback form.');
  const input = value as Record<string, unknown>;
  const result: Record<string, string> = {};
  for (const [field, max] of Object.entries({ name: 100, email: 254, subject: 150, message: 5000 })) {
    const value = input[field];
    if (typeof value !== 'string' || !value.trim() || value.trim().length > max) throw new HttpError(400, `Enter a valid ${field} (up to ${max} characters).`);
    result[field] = value.trim();
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(result.email) || /[\r\n]/.test(result.subject + result.name)) throw new HttpError(400, 'Enter a valid email, name and subject.');
  if (typeof input.rating !== 'number' || !Number.isInteger(input.rating) || input.rating < 0 || input.rating > 5) throw new HttpError(400, 'Choose a rating from 1 to 5, or leave it unrated.');
  return { name: result.name, email: result.email, subject: result.subject, message: result.message, rating: input.rating };
}
