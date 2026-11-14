import { Input } from '@/components/ui/input';

const nationalNumber = (value = '') => {
  let digits = String(value).replace(/\D/g, '');
  if (digits.startsWith('265')) digits = digits.slice(3);
  if (digits.startsWith('0')) digits = digits.slice(1);
  return digits.slice(0, 9);
};

export function MalawiPhoneInput({
  id,
  value,
  onChange,
  onBlur,
  inputRef,
  className,
  ...props
}) {
  return (
    <div className="flex">
      <span className="inline-flex h-10 items-center rounded-l-lg border border-r-0 border-input bg-muted px-3 text-sm text-muted-foreground">
        +265
      </span>
      <Input
        {...props}
        ref={inputRef}
        id={id}
        type="tel"
        inputMode="numeric"
        autoComplete="tel-national"
        value={nationalNumber(value)}
        onBlur={onBlur}
        onChange={(event) => {
          const number = nationalNumber(event.target.value);
          onChange(number ? `+265${number}` : '');
        }}
        placeholder="991234567"
        aria-label="Phone number without country code"
        className={`rounded-l-none ${className || ''}`}
      />
    </div>
  );
}
