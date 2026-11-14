import { useRef } from 'react';

import { Input } from '@/components/ui/input';

const OTP_LENGTH = 6;

export function OtpInput({ id, value = '', onChange, onBlur, disabled }) {
  const inputRefs = useRef([]);
  const digits = value.slice(0, OTP_LENGTH).split('');
  while (digits.length < OTP_LENGTH) digits.push('');

  const updateDigits = (nextDigits) => {
    onChange(nextDigits.join('').slice(0, OTP_LENGTH));
  };

  const handleChange = (index, inputValue) => {
    const enteredDigits = inputValue.replace(/\D/g, '');
    if (!enteredDigits) {
      updateDigits(digits.filter((_, digitIndex) => digitIndex !== index));
      return;
    }

    const nextDigits = [...digits];
    enteredDigits.slice(0, OTP_LENGTH - index).split('').forEach((digit, offset) => {
      nextDigits[index + offset] = digit;
    });
    updateDigits(nextDigits);
    inputRefs.current[Math.min(index + enteredDigits.length, OTP_LENGTH - 1)]?.focus();
  };

  const handleKeyDown = (index, event) => {
    if (event.key === 'ArrowLeft' && index > 0) {
      event.preventDefault();
      inputRefs.current[index - 1]?.focus();
    } else if (event.key === 'ArrowRight' && index < OTP_LENGTH - 1) {
      event.preventDefault();
      inputRefs.current[index + 1]?.focus();
    } else if (
      event.key === 'Backspace' &&
      !digits[index] &&
      index > 0
    ) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (event) => {
    const pastedDigits = event.clipboardData
      .getData('text')
      .replace(/\D/g, '')
      .slice(0, OTP_LENGTH);
    if (!pastedDigits) return;

    event.preventDefault();
    updateDigits(pastedDigits.split(''));
    inputRefs.current[Math.min(pastedDigits.length, OTP_LENGTH - 1)]?.focus();
  };

  return (
    <div
      className="flex items-center gap-2"
      role="group"
      aria-label="Six-digit verification code"
      onPaste={handlePaste}
    >
      {digits.map((digit, index) => (
        <Input
          key={`${id}-${index}`}
          ref={(element) => {
            inputRefs.current[index] = element;
          }}
          id={`${id}-${index + 1}`}
          type="text"
          inputMode="numeric"
          autoComplete={index === 0 ? 'one-time-code' : 'off'}
          aria-label={`Digit ${index + 1} of ${OTP_LENGTH}`}
          maxLength={index === 0 ? OTP_LENGTH : 1}
          value={digit}
          disabled={disabled}
          onBlur={onBlur}
          onChange={(event) => handleChange(index, event.target.value)}
          onKeyDown={(event) => handleKeyDown(index, event)}
          className="h-12 w-11 px-0 text-center text-lg font-semibold"
        />
      ))}
    </div>
  );
}
