const LEVELS = [
  { label: '',            color: 'transparent' },
  { label: 'Very Weak',  color: '#EF4444' },
  { label: 'Weak',       color: '#F97316' },
  { label: 'Fair',       color: '#EAB308' },
  { label: 'Strong',     color: '#22C55E' },
  { label: 'Very Strong', color: '#10B981' },
];

export function usePasswordStrength(password) {
  if (!password) return { score: 0, ...LEVELS[0] };

  let score = 0;
  if (password.length >= 6)           score++;
  if (password.length >= 10)          score++;
  if (/[A-Z]/.test(password))         score++;
  if (/[0-9]/.test(password))         score++;
  if (/[^A-Za-z0-9]/.test(password))  score++;

  return { score, ...LEVELS[score] };
}
