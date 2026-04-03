import { create } from "zustand";
import { persist, devtools, createJSONStorage } from "zustand/middleware";

// ---- Types ----
type Step1Data = {
  first_name?: string;
  last_name?: string;
  document?: string;
  phone?: string;
  address?: string;
};

type Step2Data = {
  first_name: string;
  last_name: string;
  phone: string;
  email: string;
  address1: string;
  address2: string;
  landmark: string;
  city: string;
  pincode: string;
  billing_address1: string;
  billing_address2: string;
  billing_landmark: string;
  billing_city: string;
  billing_pincode: string;
  billingSameAsShipping: true;
  country: string; // changed
  state: string; //
};
type Step3Data = {
  invoiceNumber: string;
  invoiceDate: string;
  currency: string;
  orderID: string;
  iossNumber: string;

  // Box Measurements
  deadWeight: number;
  length: number;
  breadth: number;
  height: number;

  // Items Details
  productName: string;
  productHsn: string;
  productQty: number;
  productPrice: number;
  productSku: string;
  percent: string;
};

type FormData = {
  step1: Step1Data;
  step2: Step2Data;
  step3: Step3Data;
  // step3: Record<string, unknown>;
  // step4: Record<string, unknown>;
};

type StoreState = {
  formData: FormData;
  setStep1: (data: Partial<Step1Data>) => void;
  setStep2: (data: Partial<Step2Data>) => void;
  setStep3: (data: Partial<Step3Data>) => void;
};

const initialStep2: Step2Data = {
  first_name: "",
  last_name: "",
  phone: "",
  email: "",
  address1: "",
  address2: "",
  landmark: "",
  city: "",
  pincode: "",
  country: "",
  state: "",
  billing_address1: "",
  billing_address2: "",
  billing_landmark: "",
  billing_city: "",
  billing_pincode: "",
  billingSameAsShipping: true,
};

const initialStep3: Step3Data = {
  invoiceNumber: "",
  invoiceDate: "",
  currency: "",
  orderID: "",
  iossNumber: "",
  deadWeight: 0,
  length: 0,
  breadth: 0,
  height: 0,
  productName: "",
  productHsn: "",
  productQty: 0,
  productPrice: 0,
  productSku: "",
  percent: "",
};
// ---- Store ----
export const useStore = create<StoreState>()(
  devtools(
    persist(
      (set) => ({
        formData: {
          step1: {}, // ✅ now valid because fields are optional
          step2: {
            first_name: "",
            last_name: "",
            phone: "",
            email: "",
            address1: "",
            address2: "",
            landmark: "",
            city: "",
            pincode: "",
            country: "", // changed
            state: "", //
            billing_address1: "",
            billing_address2: "",
            billing_landmark: "",
            billing_city: "",
            billing_pincode: "",
            billingSameAsShipping: true,
          },
          step3: {
            invoiceNumber: "",
            invoiceDate: "",
            currency: "",
            orderID: "",
            iossNumber: "",

            // Box Measurements
            deadWeight: 0,
            length: 0,
            breadth: 0,
            height: 0,

            // Items Details
            productName: "",
            productHsn: "",
            productQty: 0,
            productPrice: 0,
            productSku: "",
            percent: "",
          },
          // step3: {},
          // step4: {},
        },

        setStep1: (data) =>
          set(
            (state) => {
              const prev = state.formData.step1;

              const isChanged =
                JSON.stringify(prev) !==
                JSON.stringify({
                  ...prev,   
                  ...data,
                }); //merging of prev data with new data 

              return {
                formData: {
                  step1: {
                    ...prev,
                    ...data,
                  },
                  step2: isChanged ? initialStep2 : state.formData.step2,
                  step3: isChanged ? initialStep3 : state.formData.step3,
                },
              };
            },
            false,
            "form/setStep1",
          ),
        setStep2: (data) =>
          set(
            (state) => {
              const prev = state.formData.step2;

              const isChanged =
                JSON.stringify(prev) !==
                JSON.stringify({
                  ...prev,
                  ...data,
                });

              return {
                formData: {
                  ...state.formData,
                  step2: {
                    ...prev,
                    ...data,
                  },
                  step3: isChanged ? initialStep3 : state.formData.step3,
                },
              };
            },
            false,
            "form/setStep2",
          ),
        setStep3: (data) =>
          set(
            (state) => ({
              formData: {
                ...state.formData,
                step3: {
                  ...state.formData.step3,
                  ...data,
                },
              },
            }),
            false,
            "form/setStep3",
          ),
      }),
      {
        name: "multi-step-form", // ✅ REQUIRED for persist
        storage: createJSONStorage(() => localStorage),
      },
    ),
    {
      name: "FormStore", // ✅ devtools store name
    },
  ),
);
