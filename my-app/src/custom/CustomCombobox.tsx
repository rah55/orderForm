import { Button } from "@/components/ui/button";
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxTrigger,
} from "@/components/ui/combobox";
import { Controller } from "react-hook-form";

interface geetingsBasicProps {
  label: string;
  list: any;
  fOption: string;
  name: string;
  valueKey: string;
  labelKey: string;
  form: any;
}

export function BasicComboBox({
  label,
  list,
  fOption,
  name,
  valueKey,
  labelKey,
  form,
}: geetingsBasicProps) {
  const {
    control,
    formState: { errors },
  } = form;

  return (
    <div className="w-full flex flex-col gap-y-1">
      <label>
        {label} <span className="text-red-500">*</span>
      </label>

      <Controller
        control={control}
        name={name}
        render={({ field }) => (
          <Combobox
            items={list}
            value={
              list?.find((item: any) => item[valueKey] === field.value) ?? null
            }
            onValueChange={(selectedItem: any) =>
              field.onChange(selectedItem[valueKey])
            }
          >
            <ComboboxTrigger
              render={
                <Button
                  variant="outline"
                  className="w-full h-8 justify-between font-normal cursor-pointer"
                >
                  {field.value ? (
                    <span>
                      {
                        list?.find(
                          (item: any) => item[valueKey] === field.value,
                        )?.[labelKey]
                      }
                    </span>
                  ) : (
                    <span className="text-muted-foreground">{fOption}</span>
                  )}
                </Button>
              }
            />
            <ComboboxContent>
              <ComboboxInput showTrigger={false} placeholder="Search" />
              <ComboboxEmpty>No items found.</ComboboxEmpty>
              <ComboboxList className="m-0">
                {(item) => (
                  <ComboboxItem
                    key={item[valueKey]}
                    value={item}
                    className="cursor-pointer **:text-blue-900 data-highlighted:bg-blue-300/30 data-highlighted:text-blue-900 rounded-none"
                  >
                    {item[labelKey]}
                  </ComboboxItem>
                )}
              </ComboboxList>
            </ComboboxContent>
          </Combobox>
        )}
      />

      {errors[name] && (
        <p className="text-red-500 text-xs">{errors[name].message}</p>
      )}
    </div>
  );
}
