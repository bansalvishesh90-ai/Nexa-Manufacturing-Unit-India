import formFields from '../data/formFields.json';

const interestOptions = formFields.fields.find((field) => field.id === 'interest').options;

const emailPattern = /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)+$/;

const length = (value) => Array.from(value).length;

const validators = {
  fullName(raw) {
    const value = raw.trim();
    if (!value) return 'Enter your full name.';
    const size = length(value);
    if (size < 2 || size > 60) return 'Use 2–60 characters for your name.';
    return '';
  },
  email(raw) {
    const value = raw.trim();
    if (!value) return 'Enter your business email.';
    if (!emailPattern.test(value)) return 'Enter a valid email address.';
    return '';
  },
  company(raw) {
    const value = raw.trim();
    if (!value) return 'Enter your company name.';
    const size = length(value);
    if (size < 2 || size > 80) return 'Use 2–80 characters for your company.';
    return '';
  },
  interest(value) {
    if (!interestOptions.includes(value)) return 'Choose an area of interest.';
    return '';
  },
};

export const fieldOrder = ['fullName', 'email', 'company', 'interest'];

export const emptyValues = {
  fullName: '',
  email: '',
  company: '',
  interest: '',
};

export function validateField(id, value) {
  return validators[id](value);
}

export function validateAll(values) {
  const errors = {};
  fieldOrder.forEach((id) => {
    const message = validateField(id, values[id]);
    if (message) errors[id] = message;
  });
  return errors;
}
