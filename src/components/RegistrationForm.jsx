import { useRef, useState } from 'react';
import formFields from '../data/formFields.json';
import { emptyValues, fieldOrder, validateAll, validateField } from '../lib/validation';
import styles from './RegistrationForm.module.css';

export default function RegistrationForm({ registration }) {
  const [values, setValues] = useState(emptyValues);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const fieldRefs = useRef({});

  const handleChange = (event) => {
    const { name, value } = event.target;
    const nextValues = { ...values, [name]: value };
    setValues(nextValues);

    if (status === 'success') {
      setStatus('idle');
      return;
    }

    if (status === 'error') {
      const nextErrors = { ...errors };
      const message = validateField(name, value);
      if (message) {
        nextErrors[name] = message;
      } else {
        delete nextErrors[name];
      }
      setErrors(nextErrors);
      if (Object.keys(nextErrors).length === 0) setStatus('idle');
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = validateAll(values);
    setErrors(nextErrors);

    const firstInvalid = fieldOrder.find((id) => nextErrors[id]);
    if (firstInvalid) {
      setStatus('error');
      fieldRefs.current[firstInvalid]?.focus();
      return;
    }
    setStatus('success');
  };

  const handleClear = () => {
    setValues(emptyValues);
    setErrors({});
    setStatus('idle');
  };

  const renderControl = (field) => {
    const error = errors[field.id];
    const common = {
      id: field.id,
      name: field.id,
      value: values[field.id],
      onChange: handleChange,
      'aria-invalid': error ? 'true' : 'false',
      'aria-describedby': error ? `${field.id}-error` : undefined,
      className: `${styles.control} ${error ? styles.invalid : ''}`,
      ref: (node) => {
        fieldRefs.current[field.id] = node;
      },
    };

    if (field.type === 'select') {
      return (
        <select {...common}>
          <option value="">{field.emptyLabel}</option>
          {field.options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      );
    }

    return (
      <input
        {...common}
        type={field.type}
        placeholder={field.placeholder}
        autoComplete={field.autocomplete}
      />
    );
  };

  return (
    <section id="register" className={`container ${styles.section}`} aria-labelledby="register-heading">
      <div className={styles.copy}>
        <p className="eyebrow">{registration.eyebrow}</p>
        <h2 id="register-heading" className="sectionHeading">
          {registration.heading}
        </h2>
        <p className={styles.body}>{registration.body}</p>
        <p className={styles.note}>{registration.note}</p>
      </div>

      <form className={styles.card} onSubmit={handleSubmit} noValidate aria-labelledby="register-heading">
        <div role="status" aria-live="polite" className={styles.statusRegion}>
          {status === 'error' && <p className={styles.errorSummary}>Check the highlighted fields.</p>}
          {status === 'success' && <p className={styles.success}>{registration.success}</p>}
        </div>

        {formFields.fields.map((field) => (
          <div key={field.id} className={styles.field}>
            <label htmlFor={field.id}>{field.label}</label>
            {renderControl(field)}
            {errors[field.id] && (
              <p id={`${field.id}-error`} className={styles.error}>
                {errors[field.id]}
              </p>
            )}
          </div>
        ))}

        <div className={styles.actions}>
          <button type="submit" className="button primary block">
            {registration.button}
          </button>
          <button type="button" className={styles.clear} onClick={handleClear}>
            {registration.clearButton}
          </button>
        </div>
      </form>
    </section>
  );
}
