import InputField from "./InputField";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";
import { useStore } from "@/store/useStore";
import { Checkbox } from "@/components/ui/checkbox";
import { stepTwoFormSchema } from "@/Schemas/stepTwoFormSchema";
import { useCountry } from "./Country";
import { BasicComboBox } from "./CustomCombobox";
import { useCountryStates } from "./State";

const formSchema = stepTwoFormSchema;

interface FirstFormProps {
  onNext?: () => void;
}

export type StepTwoFormValues = z.infer<typeof formSchema>;

function StepTwoForm({ onNext }: FirstFormProps) {
  const step2data = useStore((state) => state.formData.step2);
  console.log(step2data);
  const setStep2 = useStore((state) => state.setStep2);
  const countriesData = useCountry();
  // const statesData = useCountryStates(step2form.watchValue);
  const [isSubmitting, setIsSubmitting] = useState(false);
  // const [billingSameAsShipping, setBillingSameAsShipping] = useState(true);

  // const {
  // register,
  // handleSubmit,
  // reset,
  // trigger,
  // setValue,
  // formState: { errors },
  // } = useForm<StepTwoFormValues>({
  //   resolver: zodResolver(formSchema),
  //   mode: "onChange",
  // });

  const step2form = useForm({
    resolver: zodResolver(formSchema),
    mode: "onChange",
    shouldUnregister: false,
    defaultValues: {
      country: "",
      state: "",
      billing_state: "",
      billing_country: "",
      billingSameAsShipping: true,
    },
  });

  useEffect(() => {
    if (
      step2data &&
      Object.keys(step2data).length > 0 &&
      !step2form.formState.isDirty
    ) {
      step2form.reset(step2data);
    }
  }, [step2data, step2form]);

  const countryIso = step2form.watch("country");
  const billingCountryIso = step2form.watch("billing_country");
  const billingSame = step2form.watch("billingSameAsShipping");

  const shippingStates = useCountryStates(countryIso || "");
  const billingStates = useCountryStates(billingCountryIso || "");

  // const selectedCountry = watch("country_iso2");

  const onSubmit = async (data: StepTwoFormValues) => {
    setIsSubmitting(true);
    try {
      const finalData: any = { ...data };
      if (data.billingSameAsShipping) {
        finalData.billing = "Same as shipping address";
        delete finalData.billing_address1;
        delete finalData.billing_address2;
        delete finalData.billing_landmark;
        delete finalData.billing_city;
        delete finalData.billing_country;
        delete finalData.billing_state;
      }

      setStep2(finalData);
      console.log(finalData);
      if (onNext) onNext();
    } finally {
      setIsSubmitting(false);
    }
  };

  useEffect(() => {
    if (step2form.formState.dirtyFields.country) {
      step2form.setValue("state", "");
    }
  }, [countryIso]);

  // Reset billing state when billing country changes
  useEffect(() => {
    if (step2form.formState.dirtyFields.billing_country) {
      step2form.setValue("billing_state", "");
    }
  }, [billingCountryIso]);

  // // Sync local checkbox with form (on mount/reset)
  // useEffect(() => {
  //   step2form.setValue("billingSameAsShipping", billingSameAsShipping);
  // }, []);

  return (
    <form onSubmit={step2form.handleSubmit(onSubmit)}>
      <div className="p-5 grid grid-cols-3 gap-2">
        <InputField
          required
          {...step2form.register("first_name")}
          error={step2form.formState.errors.first_name?.message}
          label="First Name"
          type="text"
          placeholder="Enter First Name..."
        />
        <InputField
          required
          {...step2form.register("last_name")}
          error={step2form.formState.errors.last_name?.message}
          label="Last Name"
          type="text"
          placeholder="Enter Last Name..."
        />
        <InputField
          required
          {...step2form.register("phone")}
          error={step2form.formState.errors.phone?.message}
          label="Mobile Number"
          type="text"
          placeholder="Enter Mobile Number..."
        />
        <InputField
          required
          {...step2form.register("email")}
          error={step2form.formState.errors.email?.message}
          label="Email Address"
          type="text"
          placeholder="Enter Email Address..."
        />
      </div>

      <div>
        <h1 className="font-bold">Shipping Address</h1>
        <div className="p-5 grid grid-cols-3 gap-2">
          <BasicComboBox
            label="Country"
            list={countriesData}
            fOption="Select Country"
            name="country"
            valueKey="country_iso2"
            labelKey="country_name"
            form={step2form}
          />
          <BasicComboBox
            label="State"
            list={shippingStates}
            fOption="Select State"
            name="state"
            valueKey="state_id"
            labelKey="state_name"
            form={step2form}
          />

          <InputField
            required
            {...step2form.register("address1")}
            error={step2form.formState.errors.address1?.message}
            label="Address1"
            type="text"
            placeholder="Enter Address1..."
          />

          <InputField
            required
            {...step2form.register("address2")}
            error={step2form.formState.errors.address2?.message}
            label="Address2"
            type="text"
            placeholder="Enter Address2..."
          />
          <div className="mt-1.5">
            <InputField
              {...step2form.register("landmark")}
              error={step2form.formState.errors.landmark?.message}
              label="Landmark"
              type="text"
              placeholder="Enter Landmark..."
            />
          </div>

          <InputField
            required
            {...step2form.register("city")}
            error={step2form.formState.errors.city?.message}
            label="City"
            type="text"
            placeholder="Enter City..."
          />
          <InputField
            required
            {...step2form.register("pincode")}
            error={step2form.formState.errors.pincode?.message}
            label="Pincode"
            type="text"
            placeholder="Enter Pincode..."
          />
        </div>
      </div>

      <div className="px-4 flex items-center gap-2 my-4">
        <Checkbox
          id="billing-checkbox"
          checked={billingSame}
          onCheckedChange={(checked) => {
            const value = !!checked;
            // setBillingSameAsShipping(value);
            step2form.setValue("billingSameAsShipping", value);
          }}
        />
        <label htmlFor="billing-checkbox">
          Billing address is same as shipping
        </label>
      </div>

      {!billingSame && (
        <div>
          <h1 className="font-bold">Billing Address</h1>
          <div className="p-5 grid grid-cols-3 gap-2">
            <BasicComboBox
              label="Country"
              list={countriesData}
              fOption="Select Country"
              name="billing_country"
              valueKey="country_iso2"
              labelKey="country_name"
              form={step2form}
            />
            <BasicComboBox
              label="State"
              list={billingStates}
              fOption="Select State"
              name="billing_state"
              valueKey="state_name"
              labelKey="state_name"
              form={step2form}
            />
            <InputField
              {...step2form.register("billing_address1")}
              error={step2form.formState.errors.billing_address1?.message}
              label="Address1"
              type="text"
              placeholder="Enter Address1..."
            />
            <InputField
              {...step2form.register("billing_address2")}
              error={step2form.formState.errors.billing_address2?.message}
              label="Address2"
              type="text"
              placeholder="Enter Address2..."
            />
            <InputField
              {...step2form.register("billing_landmark")}
              error={step2form.formState.errors.billing_landmark?.message}
              label="Landmark"
              type="text"
              placeholder="Enter Landmark..."
            />
            <InputField
              {...step2form.register("billing_city")}
              error={step2form.formState.errors.billing_city?.message}
              label="City"
              type="text"
              placeholder="Enter City..."
            />
            <InputField
              {...step2form.register("billing_pincode")}
              error={step2form.formState.errors.billing_pincode?.message}
              label="Pincode"
              type="text"
              placeholder="Enter Pincode..."
            />
          </div>
        </div>
      )}

      <div className="mt-2 flex justify-end">
        <Button
          className="bg-blue-800 text-white w-fit rounded-sm"
          type="submit"
        >
          {isSubmitting ? "Submitting..." : "Continue"}
        </Button>
      </div>
    </form>
  );
}

export default StepTwoForm;
