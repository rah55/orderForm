import * as z from "zod";

// ---- Zod Schemas ----
export const productSchema = z.object({
  productName: z.string().min(1, "Product Name is required"),
  productHsn: z
    .string()
    .min(1, "HSN is required")
    .max(8, "Must not be larger than 8 digit"),
  productQty: z.coerce.number().min(1, "Qty is required"),
  productPrice: z.coerce.number().min(1, "Unit Price is required"),
  productSku: z.string().optional(),
  percent: z.string().nonempty("This is required"),
});

export const stepThirdSchema = z.object({
  invoiceNumber: z.string().min(1, { message: "Invoice Number is required" }),
  invoiceDate: z
    .string()
    .refine(
      (val) => new Date(val) >= new Date(new Date().setHours(0, 0, 0, 0)),
      {
        message: "Invoice date cannot be in the past",
      },
    ),
  currency: z.string().nonempty("This is required"),
  orderID: z.string().optional(),
  iossNumber: z.string().optional(),

  // deadWeight: z.coerce.number().min(0, { message: "Dead Weight is required" }),
  deadWeight: z.coerce
    .number()
    .min(1, "Dead Weight is required")
    .max(300, "Dead Weight exceed than 300"),
  length: z.coerce
    .number()
    .min(1, "Length is required")
    .max(120, "Length must not be more than 120"),
  breadth: z.coerce
    .number()
    .min(1, "Breadth is required")
    .max(120, "Breadth must not be more than 120"),
  height: z.coerce
    .number()
    .min(1, "Height is required")
    .max(120, "Height must not be more than 120"),

  products: z.array(productSchema).min(1, "At least one product required"),
});
