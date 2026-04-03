import { Input } from "@/components/ui/input";
import { get } from "react-hook-form";

type BoxFieldProps = {
  label: string;
  // error?: string;
  text: string;
  name: string;
  form: any;
  required?: boolean;
  placeholder: string;
};

export default function BoxField({
  label,
  // error,
  text,
  required,
  // ...inputProps
  form,
  placeholder,
  name,
}: BoxFieldProps) {
  const {
    register,
    formState: { errors },
  } = form;

  const error = get(errors, name);

  return (
    <div className="flex flex-col gap-1 w-full">
      <label className="text-xs">
        {label} {required && <span className="text-red-500">*</span>}
      </label>

      <div className="flex">
        <Input
          {...register(name)}
          className="rounded-r-none"
          placeholder={placeholder  }
        />
        <span className="px-2 flex items-center bg-gray-200 rounded-r">
          {text}
        </span>
      </div>

      {error && <p className="text-red-500 text-xs">{error.message}</p>}
    </div>
  );
}
