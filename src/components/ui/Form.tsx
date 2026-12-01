import { useState, type InputHTMLAttributes, type ReactNode, type SelectHTMLAttributes, type TextareaHTMLAttributes } from 'react'
import { cn } from '@/lib/format'

const inputCls = 'mt-2 w-full rounded-[4px] border bg-ivory px-4 py-3 outline-none transition-colors focus:border-ink min-h-12'

export function Field({ label, error, hint, children, id }: { label: string; error?: string; hint?: string; children: ReactNode; id: string }) {
  return (
    <div>
      <label htmlFor={id} className="label text-ink">{label}</label>
      {children}
      <p id={`${id}-msg`} className={cn('mt-1.5 min-h-5 text-sm', error ? 'text-amber' : 'text-ink-soft')} role={error ? 'alert' : undefined}>
        {error ?? hint ?? ''}
      </p>
    </div>
  )
}

export function Input({ error, ...p }: InputHTMLAttributes<HTMLInputElement> & { error?: boolean }) {
  return <input {...p} aria-invalid={error || undefined} aria-describedby={`${p.id}-msg`} className={cn(inputCls, error ? 'border-amber' : 'border-hairline', p.className)} />
}
export function Textarea({ error, ...p }: TextareaHTMLAttributes<HTMLTextAreaElement> & { error?: boolean }) {
  return <textarea {...p} aria-invalid={error || undefined} aria-describedby={`${p.id}-msg`} className={cn(inputCls, 'min-h-32', error ? 'border-amber' : 'border-hairline', p.className)} />
}
export function Select({ error, children, ...p }: SelectHTMLAttributes<HTMLSelectElement> & { error?: boolean }) {
  return <select {...p} aria-invalid={error || undefined} aria-describedby={`${p.id}-msg`} className={cn(inputCls, error ? 'border-amber' : 'border-hairline', p.className)}>{children}</select>
}

type Rules<T> = Partial<Record<keyof T, (v: string, all: T) => string | undefined>>

/** tiny form helper with friendly inline validation (validates on blur, then live) */
export function useForm<T extends Record<string, string>>(initial: T, rules: Rules<T>) {
  const [values, setValues] = useState(initial)
  const [touched, setTouched] = useState<Partial<Record<keyof T, boolean>>>({})
  const errorOf = (k: keyof T) => rules[k]?.(values[k], values)
  const errors = Object.fromEntries(Object.keys(values).map((k) => [k, touched[k as keyof T] ? errorOf(k as keyof T) : undefined])) as Partial<Record<keyof T, string>>
  const bind = (k: keyof T) => ({
    id: String(k),
    name: String(k),
    value: values[k],
    onChange: (e: { target: { value: string } }) => setValues((v) => ({ ...v, [k]: e.target.value })),
    onBlur: () => setTouched((t) => ({ ...t, [k]: true })),
    error: !!errors[k],
  })
  const validate = () => {
    setTouched(Object.fromEntries(Object.keys(values).map((k) => [k, true])) as Partial<Record<keyof T, boolean>>)
    return Object.keys(values).every((k) => !errorOf(k as keyof T))
  }
  const reset = () => { setValues(initial); setTouched({}) }
  return { values, errors, bind, validate, reset }
}

export const rules = {
  required: (label: string) => (v: string) => (v.trim() ? undefined : `Please add your ${label}.`),
  email: (v: string) => (!v.trim() ? 'We’ll need an email to reply.' : /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? undefined : 'That email looks a little off — mind checking it?'),
  phone: (v: string) => (!v.trim() ? 'A phone number helps us call back.' : /^(\+?91[\s-]?)?[6-9]\d{4}[\s-]?\d{5}$/.test(v.trim()) ? undefined : 'Please use a 10-digit Indian mobile number.'),
  pin: (v: string) => (/^\d{6}$/.test(v.trim()) ? undefined : 'PIN codes have 6 digits.'),
}
