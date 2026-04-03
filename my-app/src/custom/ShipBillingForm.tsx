// // ShippingBillingForm.tsx
// import React from "react";
// import {  type FieldErrors, type UseFormRegister,  } from "react-hook-form";

// import { type StepTwoFormValues } from "./StepTwoForm";
// import { Button } from "@/components/ui/button";
// import InputField from "./InputField";


// interface ShippingBillingFormProps {
//   register: UseFormRegister<StepTwoFormValues>;
//   errors: FieldErrors<StepTwoFormValues>;
//   watchedFields?: Partial<StepTwoFormValues>; // optional
//   onSubmit?: (data: StepTwoFormValues) => void;
//   submitButtonLabel?: string;
//   isSubmitting?: boolean;
//   disableSubmit?: boolean;
// }

// const ShippingBillingForm: React.FC<ShippingBillingFormProps> = ({
//   register,
//   errors,
//   onSubmit,
//   submitButtonLabel = "Submit",
//   isSubmitting = false,
//   disableSubmit = false,
// }) => {
//   return (
//     <form onSubmit={onSubmit ? (e) => { e.preventDefault(); onSubmit({} as StepTwoFormValues); } : undefined}>
//       <div className="p-5 grid grid-cols-3 gap-2">
//         <InputField {...register("first_name")} error={errors.first_name?.message} label="First Name" placeholder="Enter First Name..." />
//         <InputField {...register("last_name")} error={errors.last_name?.message} label="Last Name" placeholder="Enter Last Name..."/>
//         <InputField {...register("phone")} error={errors.phone?.message} label="Phone"placeholder="Enter Phone..." />
//         <InputField {...register("email")} error={errors.email?.message} label="Email" placeholder="Enter Email..."/>
//         <InputField {...register("address1")} error={errors.address1?.message} label="Address1" placeholder="Enter Address1..."/>
//         <InputField {...register("address2")} error={errors.address2?.message} label="Address2" placeholder="Enter Address2..."/>
//         <InputField {...register("landmark")} error={errors.landmark?.message} label="Landmark" placeholder="Enter Landmark..."/>
//         <InputField {...register("city")} error={errors.city?.message} label="City" placeholder="Enter City ..." />
//         <InputField {...register("pincode")} error={errors.pincode?.message} label="Pincode" placeholder="Enter pincode..." />
//       </div>

//       {onSubmit && (
//         <div className="mt-4 flex justify-end">
//           <Button type="submit" disabled={disableSubmit || isSubmitting}>
//             {isSubmitting ? "Submitting..." : submitButtonLabel}
//           </Button>
//         </div>
//       )}
//     </form>
//   );
// };

// export default ShippingBillingForm;