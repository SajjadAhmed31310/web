import { format, formatDistanceToNow } from 'date-fns';
import { arSA } from 'date-fns/locale';

/**
 * Format date to Arabic locale
 * @param {Date|string|number} date - The date to format
 * @param {string} formatStr - The format string
 * @returns {string} Formatted date string in Arabic
 */
export function formatDate(date, formatStr = 'dd MMMM yyyy') {
  return format(new Date(date), formatStr, { locale: arSA });
}

/**
 * Format time to Arabic locale
 * @param {Date|string|number} date - The date to format
 * @param {string} formatStr - The format string
 * @returns {string} Formatted time string in Arabic
 */
export function formatTime(date, formatStr = 'HH:mm') {
  return format(new Date(date), formatStr, { locale: arSA });
}

/**
 * Format date and time to Arabic locale
 * @param {Date|string|number} date - The date to format
 * @returns {string} Formatted date and time string in Arabic
 */
export function formatDateTime(date) {
  return format(new Date(date), 'dd MMMM yyyy HH:mm', { locale: arSA });
}

/**
 * Get relative time in Arabic (e.g., "منذ 3 دقائق")
 * @param {Date|string|number} date - The date to format
 * @param {Object} options - Options for formatting
 * @returns {string} Relative time string in Arabic
 */
export function formatRelativeTime(date, options = {}) {
  return formatDistanceToNow(new Date(date), {
    addSuffix: true,
    locale: arSA,
    ...options,
  });
}

/**
 * Format number with Arabic-Indic digits
 * @param {number} number - The number to format
 * @returns {string} Number formatted with Arabic-Indic digits
 */
export function formatArabicNumber(number) {
  const arabicDigits = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
  return number
    .toString()
    .split('')
    .map((digit) => arabicDigits[digit] || digit)
    .join('');
}

/**
 * Format large numbers with K, M, B suffixes in Arabic
 * @param {number} number - The number to format
 * @returns {string} Formatted number with suffix
 */
export function formatCompactNumber(number) {
  if (number >= 1000000000) {
    return `${(number / 1000000000).toFixed(1)} مليار`;
  }
  if (number >= 1000000) {
    return `${(number / 1000000).toFixed(1)} مليون`;
  }
  if (number >= 1000) {
    return `${(number / 1000).toFixed(1)} ألف`;
  }
  return formatArabicNumber(Math.round(number));
}

/**
 * Validate email format
 * @param {string} email - The email to validate
 * @returns {boolean} True if valid email
 */
export function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

/**
 * Validate password strength
 * @param {string} password - The password to validate
 * @returns {Object} Validation result with strength score
 */
export function validatePassword(password) {
  const requirements = {
    minLength: password.length >= 8,
    hasUpperCase: /[A-Z]/.test(password),
    hasLowerCase: /[a-z]/.test(password),
    hasNumber: /\d/.test(password),
    hasSpecialChar: /[!@#$%^&*(),.?":{}|<>]/.test(password),
  };

  const score = Object.values(requirements).filter(Boolean).length;
  const strength = score === 5 ? 'قوي' : score >= 3 ? 'متوسط' : 'ضعيف';

  return {
    valid: score === 5,
    score,
    strength,
    requirements,
  };
}

/**
 * Sanitize HTML to prevent XSS
 * @param {string} html - The HTML to sanitize
 * @returns {string} Sanitized HTML
 */
export function sanitizeHtml(html) {
  const temp = document.createElement('div');
  temp.textContent = html;
  return temp.innerHTML;
}

/**
 * Truncate text with ellipsis
 * @param {string} text - The text to truncate
 * @param {number} maxLength - Maximum length
 * @returns {string} Truncated text
 */
export function truncateText(text, maxLength = 100) {
  if (!text || text.length <= maxLength) return text;
  return text.substring(0, maxLength) + '...';
}

/**
 * Generate unique ID
 * @returns {string} Unique ID
 */
export function generateId() {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

/**
 * Debounce function
 * @param {Function} func - The function to debounce
 * @param {number} wait - Wait time in milliseconds
 * @returns {Function} Debounced function
 */
export function debounce(func, wait = 300) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

/**
 * Throttle function
 * @param {Function} func - The function to throttle
 * @param {number} limit - Limit time in milliseconds
 * @returns {Function} Throttled function
 */
export function throttle(func, limit = 300) {
  let inThrottle;
  return function (...args) {
    if (!inThrottle) {
      func.apply(this, args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
}
