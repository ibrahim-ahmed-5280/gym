import { useId, useState } from 'react'
import { AlertCircle, Eye, EyeOff } from 'lucide-react'
import { cn } from '../../utils/helpers.js'

/**
 * FormInput — one component for text inputs, selects and textareas.
 *
 * It is designed for CONTROLLED forms: the parent passes `value` and
 * `onChange`, so React state is always the single source of truth.
 *
 *   <FormInput label="Email" name="email" type="email"
 *              value={form.email} onChange={handleChange} error={errors.email} />
 *
 * Accessibility: the <label> is linked with htmlFor/id, errors are linked
 * with aria-describedby and announced (role="alert"), and aria-invalid is set.
 * Password fields get a show/hide toggle.
 */
export default function FormInput({
  label,
  name,
  type = 'text',
  as = 'input',
  value,
  onChange,
  error,
  hint,
  options = [],
  placeholder,
  required = false,
  tone = 'dark',
  icon: Icon,
  suffix,
  className,
  inputClassName,
  rows = 5,
  ...rest
}) {
  const id = useId()
  const [showPassword, setShowPassword] = useState(false)
  const light = tone === 'light'
  const describedBy = [error && `${id}-error`, hint && `${id}-hint`].filter(Boolean).join(' ') || undefined
  const isPassword = type === 'password'

  const fieldClasses = cn(
    'w-full border bg-transparent px-4 text-[15px] outline-none transition-[border-color,background-color] duration-200',
    'focus:border-lime focus-visible:outline-none',
    light
      ? 'border-line-light text-dark placeholder:text-graphite/70 hover:border-dark/40 focus:border-dark'
      : 'border-line bg-ink/40 text-white placeholder:text-muted/60 hover:border-white/30',
    error && 'border-error hover:border-error focus:border-error',
    as === 'textarea' ? 'py-3.5 leading-relaxed' : 'h-12',
    Icon && 'pl-11',
    (isPassword || suffix) && 'pr-12',
    inputClassName,
  )

  const shared = {
    id,
    name,
    value,
    onChange,
    required,
    placeholder,
    'aria-invalid': error ? true : undefined,
    'aria-describedby': describedBy,
    className: fieldClasses,
    ...rest,
  }

  let field
  if (as === 'select') {
    field = (
      <select {...shared} className={cn(shared.className, 'appearance-none pr-10', light ? '' : '[&>option]:bg-coal')}>
        {placeholder && (
          <option value="" disabled>
            {placeholder}
          </option>
        )}
        {options.map((opt) => {
          const o = typeof opt === 'string' ? { value: opt, label: opt } : opt
          return (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          )
        })}
      </select>
    )
  } else if (as === 'textarea') {
    field = <textarea rows={rows} {...shared} />
  } else {
    field = <input type={isPassword && showPassword ? 'text' : type} {...shared} />
  }

  return (
    <div className={cn('flex flex-col gap-2', className)}>
      {label && (
        <label htmlFor={id} className={cn('text-[12px] font-semibold uppercase tracking-[0.14em]', light ? 'text-dark' : 'text-white/80')}>
          {label}
          {required && (
            <span className="ml-1 text-lime" aria-hidden="true">
              *
            </span>
          )}
        </label>
      )}
      <div className="relative">
        {Icon && <Icon className={cn('pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2', light ? 'text-graphite' : 'text-muted')} aria-hidden="true" />}
        {field}
        {as === 'select' && (
          <span className={cn('pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 border-x-[5px] border-t-[6px] border-x-transparent', light ? 'border-t-dark' : 'border-t-white/70')} aria-hidden="true" />
        )}
        {isPassword && (
          <button
            type="button"
            onClick={() => setShowPassword((v) => !v)}
            className={cn('absolute right-1 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center transition-colors', light ? 'text-graphite hover:text-dark' : 'text-muted hover:text-white')}
            aria-label={showPassword ? 'Hide password' : 'Show password'}
            aria-pressed={showPassword}
          >
            {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </button>
        )}
        {suffix && !isPassword && (
          <span className={cn('pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-sm font-semibold', light ? 'text-graphite' : 'text-muted')}>{suffix}</span>
        )}
      </div>
      {hint && !error && (
        <p id={`${id}-hint`} className={cn('text-xs', light ? 'text-graphite' : 'text-muted')}>
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} role="alert" className="flex items-center gap-1.5 text-[13px] font-medium text-error">
          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          {error}
        </p>
      )}
    </div>
  )
}

/** Checkbox with the same error handling conventions */
export function Checkbox({ name, checked, onChange, children, error, tone = 'dark' }) {
  const id = useId()
  const light = tone === 'light'
  return (
    <div>
      <label htmlFor={id} className="flex cursor-pointer items-start gap-3">
        <span className="relative mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center">
          <input
            id={id}
            type="checkbox"
            name={name}
            checked={checked}
            onChange={onChange}
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? `${id}-error` : undefined}
            className={cn('peer absolute inset-0 h-5 w-5 cursor-pointer appearance-none border transition-colors checked:border-lime checked:bg-lime', light ? 'border-dark/40' : 'border-white/40', error && 'border-error')}
          />
          <svg className="pointer-events-none relative hidden h-3.5 w-3.5 text-ink peer-checked:block" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M3 8.5 6.5 12 13 4.5" stroke="currentColor" strokeWidth="2.4" />
          </svg>
        </span>
        <span className={cn('text-sm leading-relaxed', light ? 'text-graphite' : 'text-muted')}>{children}</span>
      </label>
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-2 flex items-center gap-1.5 text-[13px] font-medium text-error">
          <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
          {error}
        </p>
      )}
    </div>
  )
}
