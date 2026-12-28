import { ChevronDown } from 'lucide-react';
import { useId, type InputHTMLAttributes, type ReactNode, type SelectHTMLAttributes, type TextareaHTMLAttributes, type Ref } from 'react';
import { useTranslation } from 'react-i18next';

interface FieldProps {
  label: string;
  error?: string;
  hint?: string;
  optional?: boolean;
  className?: string;
}

interface ControlProps {
  id: string;
  'aria-invalid': boolean;
  'aria-describedby': string | undefined;
  'aria-required': boolean;
  className: string;
}

const control =
  'w-full min-h-12 rounded-none border-0 border-b bg-transparent py-2 text-base text-charcoal transition-colors focus:border-terracotta aria-invalid:border-clay';

function Field({ label, error, hint, optional, className = '', children }: FieldProps & { children: (props: ControlProps) => ReactNode }) {
  const { t } = useTranslation();
  const id = useId();
  const messageId = `${id}-message`;

  return (
    <div className={className}>
      <label htmlFor={id} className="eyebrow block text-stone">
        {label}
        {optional && <span className="normal-case"> ({t('contact.optional')})</span>}
      </label>
      {children({
        id,
        'aria-invalid': Boolean(error),
        'aria-describedby': error || hint ? messageId : undefined,
        'aria-required': !optional,
        className: `${control} border-field`,
      })}
      {(error || hint) && (
        <p id={messageId} className={`mt-2 text-sm ${error ? 'text-clay' : 'text-stone'}`}>
          {error ?? hint}
        </p>
      )}
    </div>
  );
}

type InputProps = FieldProps & InputHTMLAttributes<HTMLInputElement> & { ref?: Ref<HTMLInputElement> };

export function TextField({ label, error, hint, optional, className, ...input }: InputProps) {
  return (
    <Field {...{ label, error, hint, optional, className }}>{(props) => <input {...input} {...props} />}</Field>
  );
}

type SelectProps = FieldProps & SelectHTMLAttributes<HTMLSelectElement> & { ref?: Ref<HTMLSelectElement> };

export function SelectField({ label, error, hint, optional, className, children, ...select }: SelectProps) {
  return (
    <Field {...{ label, error, hint, optional, className }}>
      {(props) => (
        <div className="relative">
          <select {...select} {...props} className={`${props.className} appearance-none pe-8 [&>option]:bg-ivory`}>
            {children}
          </select>
          <ChevronDown aria-hidden className="pointer-events-none absolute end-0 top-1/2 size-4 -translate-y-1/2" />
        </div>
      )}
    </Field>
  );
}

type AreaProps = FieldProps & TextareaHTMLAttributes<HTMLTextAreaElement> & { ref?: Ref<HTMLTextAreaElement> };

export function TextAreaField({ label, error, hint, optional, className, ...area }: AreaProps) {
  return (
    <Field {...{ label, error, hint, optional, className }}>
      {(props) => <textarea rows={5} {...area} {...props} />}
    </Field>
  );
}
