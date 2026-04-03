import { useState } from "react";
import FirstForm from "./custom/FirstForm";
import StepTwoForm from "./custom/StepTwoForm";
import StepThirdForm from "./custom/StepThirdForm";
import CustomCard from "./custom/CustomCard";
import StepFourthForm from "./custom/StepFourthForm";

import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import { Separator } from "./components/ui/separator";
import RightSide from "./components/ui/RightSide";
import { AccordionComponent } from "./custom/AccordionComponent";

type Step = {
  id: string;
  title: string;
  component: React.ComponentType<{ onNext: () => void }>;
  heading?: string;
};

function App() {
  const steps: Step[] = [
    {
      id: "step-1",
      title: "1️⃣ Consignor Details",
      component: FirstForm,
      heading: "",
    },
    {
      id: "step-2",
      title: "2️⃣ Consignee Details",
      component: StepTwoForm,
      heading: "Personal Details",
    },
    {
      id: "step-3",
      title: "3️⃣ Shipments Details",
      component: StepThirdForm,
      heading: "",
    },
    {
      id: "step-4",
      title: "4️⃣ Select Shipping Partner ",
      component: StepFourthForm,
      heading: "",
    },
  ];

  const [activeStep, setActiveStep] = useState<string>("step-1");
  const [completedSteps, setCompletedSteps] = useState<Record<string, boolean>>(
    {},
  );

  const getIndex = (id: string) => steps.findIndex((s) => s.id === id);

  return (
    <div className="grid grid-cols-6 p-5 gap-4 ">
      {/* LEFT SIDE */}
      <div className="col-span-4 p-5">
        <Accordion
          type="single"
          collapsible
          value={activeStep}
          onValueChange={(val) => {
            if (!val) return;

            const clickedIndex = getIndex(val);
            const activeIndex = getIndex(activeStep);

            if (clickedIndex > activeIndex) return;

            setActiveStep(val);
          }}
          className="space-y-4"
        >
          {steps.map((step, index) => {
            const isActive = activeStep === step.id;
            const isCompleted = completedSteps[step.id];
            const activeIndex = getIndex(activeStep);
            const isDisabled = index > activeIndex;

            const StepComponent = step.component;

            return (
              <AccordionItem
                key={step.id}
                value={step.id}
                className={`border ${
                  isDisabled ? "opacity-50 pointer-events-none" : ""
                }`}
              >
                {/* Header */}
                <div className="flex items-center justify-between px-4">
                  <AccordionTrigger className="[&>svg]:hidden flex-1 text-left">
                    <div className="flex items-center gap-2">{step.title}</div>
                  </AccordionTrigger>

                  {/* Change Button */}
                  {isCompleted && !isActive && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveStep(step.id);
                      }}
                      className="text-sm text-blue-500 hover:underline"
                    >
                      Change
                    </button>
                  )}
                </div>

                {/* Content */}
                <Separator />
                <AccordionContent className="p-0 overflow-auto">
                  {isActive && (
                    <CustomCard title={step.title} heading={step.heading || ""}>
                      <StepComponent
                        onNext={() => {
                          setCompletedSteps((prev) => ({
                            ...prev,
                            [step.id]: true,
                          }));

                          // 👉 Move to next step
                          const nextStep = steps[index + 1];
                          if (nextStep) {
                            setActiveStep(nextStep.id);
                          }
                        }}
                      />
                    </CustomCard>
                  )}
                </AccordionContent>
              </AccordionItem>
            );
          })}
        </Accordion>
      </div>

      {/* RIGHT SIDE */}
      <div className="shadow-sm h-fit mt-5 col-span-2">
        <RightSide />
        <AccordionComponent />
      </div>
    </div>
  );
}

export default App;
