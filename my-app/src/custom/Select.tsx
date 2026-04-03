import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/components/ui/combobox";
import { Controller } from "react-hook-form";
import { get } from "react-hook-form";

interface GeetingsBasicProps {
  label: string;
  list: string[];
  fOption: string;
  name: string;
  form: any;
  defaultVal: string;
}

export function Selection({
  label,
  list,
  fOption,
  name,
  form,
  defaultVal,
}: GeetingsBasicProps) {
  const {
    control,
    formState: { errors },
  } = form;

  const error = get(errors, name);

  return (
    <div className="w-full flex flex-col gap-y-1 ">
      <label className="text-xs mb-2">
        {label} <span className="text-red-500">*</span>
      </label>

      <Controller
        control={control}
        name={name}
        render={({ field }) => (
          <Combobox
            items={list}
            value={field.value || defaultVal}
            onValueChange={(val) => field.onChange(val)}
          >
            <ComboboxInput placeholder={fOption} />
            <ComboboxContent>
              <ComboboxEmpty>No items found.</ComboboxEmpty>
              <ComboboxList>
                {(item) => (
                  <ComboboxItem key={item} value={item}>
                    {item}
                  </ComboboxItem>
                )}
              </ComboboxList>
            </ComboboxContent>
          </Combobox>
        )}
      />
      {error && <p className="text-red-500 text-xs">{error.message}</p>}
    </div>
  );
}
