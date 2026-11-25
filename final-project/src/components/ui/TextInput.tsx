import type { InputHTMLAttributes, Ref } from 'react'
import './TextInput.css'

interface TextInputProps extends InputHTMLAttributes<HTMLInputElement> {
  id: string
  label: string
  labelHidden?: boolean
  inputRef?: Ref<HTMLInputElement>
}

export default function TextInput({
  id,
  label,
  labelHidden = false,
  inputRef,
  className = '',
  ...props
}: TextInputProps) {
  const labelClassName = labelHidden ? 'sr-only' : 'text-input__label'

  return (
    <>
      <label className={labelClassName} htmlFor={id}>
        {label}
      </label>
      <input
        id={id}
        ref={inputRef}
        className={`text-input ${className}`.trim()}
        {...props}
      />
    </>
  )
}
