import InputField from "./InputField";
import BoxField from "./BoxField";
import { Selection } from "./Select";
// import { percents } from "@/constant/percent";
import { Button } from "@/components/ui/button";

import * as z from "zod";
import { step3DefaultVal } from "@/constant/defaultValues";

import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useState } from "react";
import { useStore } from "@/store/useStore";
import { stepThirdSchema } from "@/Schemas/stepThirdFormSchema";
// import { currencys } from "@/constant/Currency";

export type stepThirdValues = z.infer<typeof stepThirdSchema>;
interface FirstFormProps {
  onNext?: () => void;
}

// ---- Component ----
function StepThirdForm({ onNext }: FirstFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const step3data = useStore((state) => state.formData.step3);
  const setStep3 = useStore((state) => state.setStep3);
  const today = new Date().toISOString().split("T")[0];
  const currencys: string[] = [
    "INR",
    "EUR",
    "GBP",
    "JPY",
    "USD",
    "AUD",
    "CAD",
    "CHF",
    "CNY",
  ];

  const percents: string[] = ["0%", "0.25", "3%", "5%", "12%", "18%", "28%"];

  const step3form = useForm({
    resolver: zodResolver(stepThirdSchema),
    mode: "onChange",
    defaultValues: step3DefaultVal,
  });

  const { fields, append, remove } = useFieldArray({
    control: step3form.control,
    name: "products",
  });

  const products = step3form.watch("products");
  const currency = step3form.watch("currency");
  const totalAmount =
    products?.reduce((sum, item) => {
      const qty = Number(item.productQty) || 0;
      const price = Number(item.productPrice) || 0;
      return sum + qty * price;
    }, 0) || 0;

  const onSubmit = async (data: stepThirdValues) => {
    setIsSubmitting(true);
    try {
      setStep3(data);
      console.log("Saved to store:", data);
      if (onNext) onNext();
      await new Promise((res) => setTimeout(res, 2000));
    } finally {
      setIsSubmitting(false);
    }
  };

  useEffect(() => {
    if (step3data) {
      step3form.reset(step3data);
    }
  }, [step3data, step3form]);
  return (
    <form onSubmit={step3form.handleSubmit(onSubmit)}>
      <div className="p-5">
        {/* Invoice Fields */}
        <div className="grid grid-cols-3 gap-2">
          <InputField
            required
            {...step3form.register("invoiceNumber")}
            error={step3form.formState.errors.invoiceNumber?.message}
            placeholder="Enter Invoice number"
            label="Invoice Number"
            type="text"
          />
          <InputField
            {...step3form.register("invoiceDate")}
            error={step3form.formState.errors.invoiceDate?.message}
            placeholder="Enter Date"
            label="Invoice Date"
            type="date"
            required
            min={today}
          />
          <Selection
            label="Currency"
            list={currencys}
            fOption="Select Currency"
            name="currency"
            form={step3form}
            defaultVal="INR"
          />
          <InputField
            {...step3form.register("orderID")}
            error={step3form.formState.errors.orderID?.message}
            placeholder="Enter order/reference ID"
            label="Order/Reference ID"
            type="text"
          />
          <InputField
            {...step3form.register("iossNumber")}
            error={step3form.formState.errors.iossNumber?.message}
            placeholder="Enter IOSS Number"
            label="IOSS Number"
            type="text"
          />
        </div>

        {/* Box Measurement */}
        <div className="py-5">
          <h1 className="font-bold">Box Measurement</h1>
          <div className="grid grid-cols-4 gap-2">
            <BoxField
              // {...step3form.register("deadWeight")} required
              // error={step3form.formState.errors.deadWeight?.message}
              label="Dead Weight"
              text="kg"
              placeholder="EG.1.25"
              name="deadWeight"
              form={step3form}
            />
            <BoxField
              // {...step3form.register("length")} required
              // error={step3form.formState.errors.length?.message}
              label="Length"
              text="cm"
              placeholder="EG.1.25cm"
              name="length"
              form={step3form}
            />
            <BoxField
              // {...step3form.register("breadth")}
              // error={step3form.formState.errors.breadth?.message}
              label="Breadth"
              name="breadth"
              form={step3form}
              text="cm"
              placeholder="EG.1.25cm"
            />
            <BoxField
              // {...step3form.register("height")}
              // error={step3form.formState.errors.height?.message}
              name="height"
              form={step3form}
              label="Height"
              text="cm"
              placeholder="EG.1.25cm"
            />
          </div>
        </div>

        {/* Products */}
        <div className="py-5">
          <div className="flex gap-2">
            <h1 className="font-bold">Item(s) Details</h1>
            <p className="p-1 bg-amber-100 text-[8px] text-amber-500 rounded-sm">
              Item that can export
            </p>
          </div>

          <div className="py-5">
            {fields.map((field, index) => (
              <div
                key={field.id}
                className="grid grid-cols-7 gap-2 mb-3 border p-3 rounded"
              >
                <InputField
                  placeholder="Enter Product Name"
                  required
                  {...step3form.register(`products.${index}.productName`)}
                  error={
                    step3form.formState.errors.products?.[index]?.productName
                      ?.message
                  }
                  label="Product Name"
                />
                <InputField
                  placeholder="Enter HSN"
                  required
                  {...step3form.register(`products.${index}.productHsn`)}
                  error={
                    step3form.formState.errors.products?.[index]?.productHsn
                      ?.message
                  }
                  label="HSN"
                />
                <InputField
                  placeholder="Enter Qty"
                  required
                  {...step3form.register(`products.${index}.productQty`)}
                  error={
                    step3form.formState.errors.products?.[index]?.productQty
                      ?.message
                  }
                  label="Qty"
                />
                <InputField
                  placeholder="Enter Price"
                  required
                  {...step3form.register(`products.${index}.productPrice`)}
                  error={
                    step3form.formState.errors.products?.[index]?.productPrice
                      ?.message
                  }
                  label="Unit Price"
                />

                <Selection
                  name={`products.${index}.percent`}
                  label="IGST (%)"
                  list={percents}
                  fOption="Select IGST"
                  defaultVal="0%"
                  // valueKey="value"
                  // labelKey="label"

                  form={step3form}
                />

                <InputField
                  placeholder="Enter SKU"
                  {...step3form.register(`products.${index}.productSku`)}
                  error={
                    step3form.formState.errors.products?.[index]?.productSku
                      ?.message
                  }
                  label="SKU"
                />

                {/* Remove Button */}
                {index !== 0 && (
                  <div className="mx-5 mt-8">
                    <button
                      type="button"
                      onClick={() => remove(index)}
                      className="text-red-500 text-sm cursor-pointer"
                    >
                      <img
                        className="h-5 w-5"
                        src="https://cdn-icons-png.flaticon.com/512/6861/6861362.png"
                      ></img>
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="flex justify-between">
        <p
          className="underline text-blue-600 px-5 cursor-pointer"
          onClick={() =>
            append({
              productName: "",
              productHsn: "",
              productQty: 0,
              productPrice: 0,
              productSku: "",
              percent: "",
            })
          }
        >
          + Add Another Product
        </p>
        <p className="font-bold">
          Total Price: {currency || "INR"}: {totalAmount}
        </p>
      </div>

      <div className="flex justify-end ">
        <Button
          type="submit"
          disabled={isSubmitting}
          className="bg-blue-800 text-white w-fit rounded-sm"
        >
          {isSubmitting ? "Submitting..." : "Select Shipping"}
        </Button>
      </div>
    </form>
  );
}

export default StepThirdForm;
