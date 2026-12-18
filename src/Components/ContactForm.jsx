import { useState } from "react";
import { BackIcon } from "./Icons";
import "./Style/ContactForm.css";

const emptyValues = { name: "", email: "", job: "", phone: "" };

const fields = [
  { key: "name", label: "نام و نام خانوادگی" },
  { key: "email", label: "ایمیل" },
  { key: "job", label: "شغل" },
  { key: "phone", label: "تلفن همراه" },
];

const toEnglishDigits = (text) =>
  text.replace(/[۰-۹]/g, (d) => "۰۱۲۳۴۵۶۷۸۹".indexOf(d));

function validate(values) {
  const errors = {};

  if (values.name.trim().length < 6) {
    errors.name = "حداقل 6 کاراکتر وارد کنید.";
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = "یک ایمیل معتبر وارد کنید.";
  }
  if (values.phone && !/^09\d{9}$/.test(values.phone)) {
    errors.phone = "شماره‌ی معتبر وارد کنید (مثل 09123456789).";
  }

  return errors;
}

function ContactForm({
  initialValues = emptyValues,
  submitText,
  onSubmit,
  onCancel,
}) {
  const [values, setValues] = useState(initialValues);
  const [touched, setTouched] = useState(
    initialValues === emptyValues
      ? {}
      : { name: true, email: true, phone: true },
  );

  const errors = validate(values);
  const isValid = Object.keys(errors).length === 0;

  const handleChange = (key, value) => {
    const newValue = key === "phone" ? toEnglishDigits(value) : value;
    setValues({ ...values, [key]: newValue });
    setTouched({ ...touched, [key]: true });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isValid) onSubmit(values);
  };

  return (
    <form className="form-box" onSubmit={handleSubmit}>
      <button
        type="button"
        className="form-back"
        onClick={onCancel}
        title="بازگشت"
      >
        <BackIcon />
      </button>

      {fields.map(({ key, label }) => (
        <label key={key} className="form-field">
          <span>{label}:</span>
          <input
            type="text"
            value={values[key]}
            onChange={(e) => handleChange(key, e.target.value)}
            className={
              touched[key] && errors[key] ? "form-input invalid" : "form-input"
            }
          />
          {touched[key] && errors[key] && (
            <small className="form-error">{errors[key]}</small>
          )}
        </label>
      ))}

      <button type="submit" className="form-submit" disabled={!isValid}>
        {submitText}
      </button>
    </form>
  );
}

export default ContactForm;
