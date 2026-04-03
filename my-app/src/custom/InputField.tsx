import { Input } from "@/components/ui/input";
import { Field, FieldLabel } from "@/components/ui/field";

interface InputFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  required?: boolean;
}

export default function InputField({
  label,
  error,
  required,
  ...inputProps
}: InputFieldProps) {
  return (
    <Field>
      <FieldLabel className="text-[10px]">
        {label} {required && <span className="text-red-600 text-sm">*</span>}
      </FieldLabel>

      <Input {...inputProps} className={`rounded-sm ${!required && "mt-2"}`} />

      {error && <p className="text-red-500 text-xs">{error}</p>}
    </Field>
  );
}
