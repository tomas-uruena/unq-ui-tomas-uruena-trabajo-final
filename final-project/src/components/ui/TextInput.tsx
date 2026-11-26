import type { InputHTMLAttributes, Ref } from 'react'
import './TextInput.css'

interface TextInputProps extends InputHTMLAttributes<HTMLInputElement> {
  id: string
  label: string
  labelHidden?: boolean
  prefix?: string
  inputRef?: Ref<HTMLInputElement>
}

export default function TextInput({
  id,
  label,
  labelHidden = false,
  prefix,
  inputRef,
  className = '',
  ...props
}: TextInputProps) {
  const labelClassName = labelHidden ? 'sr-only' : 'text-input__label'

  return (
    <div className={`text-input ${className}`.trim()}>
      <label className={labelClassName} htmlFor={id}>
        {label}
      </label>
      <div
        className="text-input__field"
        onClick={(event) => {
          event.currentTarget.querySelector('input')?.focus()
        }}
      >
        {prefix && (
          <span className="text-input__prefix" aria-hidden="true">
            {prefix}
          </span>
        )}
        <input
          id={id}
          ref={inputRef}
          className="text-input__control"
          {...props}
        />
      </div>
    </div>
  )
}
