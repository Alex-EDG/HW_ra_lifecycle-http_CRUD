import React, { useState } from 'react';

function Form({ onChange, disabled }) {
  const [ value, setValue ] = useState('');
  const handleChange = (e) => {
    e.preventDefault();
    if (!value.trim()) return;
    onChange(value);
    setValue('');
  };

  return (
    <form className="crud__form form" name="form" onSubmit={handleChange}>
      <div className="crud__form-content">
        <label htmlFor="textarea">New Note</label>
        <textarea
          id="textarea"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          disabled={disabled}
          placeholder="Enter your note here..."
          rows={5}
          required
        />
      </div>
      <button
        className="crud__btn crud__btn-add"
        type="submit"
        title="Add note..."
        disabled={!value.trim() || disabled}
      >
      </button>
    </form>
  );
};

export default Form;
