import * as z from "zod";

export const stepTwoFormSchema = z
  .object({
    first_name: z.string().nonempty("First name is required"),
    last_name: z.string().nonempty("Last name is required"),
    phone: z.string().nonempty("Phone is required"),
    email: z.string().email("Invalid email"),
    country: z.string().nonempty("Country is required"),
    state: z.string().nonempty("State is required"),
    address1: z.string().nonempty("Address1 is required"),
    address2: z.string().nonempty("Address2 is required"),
    landmark: z.string().optional(),
    city: z.string().nonempty("City is required"),
    pincode: z.string().nonempty("Pincode is required"),

    billingSameAsShipping: z.boolean(),

    billing_address1: z.string().optional(),
    billing_country: z.string().optional(),
    billing_state: z.string().optional(),
    billing_address2: z.string().optional(),
    billing_landmark: z.string().optional(),
    billing_city: z.string().optional(),
    billing_pincode: z.string().optional(),
  })
  .superRefine((data, ctx) => {
    if (!data.billingSameAsShipping) {
      const requiredBillingFields = [
        "billing_address1",
        "billing_country",
        "billing_state",
        "billing_address2",
        "billing_city",
        "billing_pincode",
      ];

      requiredBillingFields.forEach((field) => {
        if (!data[field as keyof typeof data]) {
          ctx.addIssue({
            path: [field],
            code: z.ZodIssueCode.custom,
            message: "This field is required",
          });
        }
      });
    }
  });
