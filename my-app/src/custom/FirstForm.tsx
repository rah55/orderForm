import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxTrigger,
  ComboboxValue,
} from "@/components/ui/combobox";
import { Separator } from "@/components/ui/separator";
import { customers } from "@/constant/customers";
import { useStore } from "@/store/useStore";
import { useEffect, useState } from "react";

interface FirstFormProps {
  onNext?: () => void; // optional prop
}

function FirstForm({onNext}:FirstFormProps) {
  // const [selectedCustomer, setSelectedCustomer] = useState(customers[0]);

  const savedStep1 = useStore((state) => state.formData.step1);
  const setStep1 = useStore((state) => state.setStep1);

  const [selectedCustomer, setSelectedCustomer] = useState(() => {
    return savedStep1 && Object.keys(savedStep1).length ? savedStep1 : customers[0];
  });

  useEffect(() => {
    if (savedStep1 && Object.keys(savedStep1).length) {
      setSelectedCustomer(savedStep1);
    }
  }, [savedStep1]);

  const handleSubmit = () => {
    setStep1(selectedCustomer);
    
    console.log("Saved to store:", selectedCustomer);
     if (onNext) {
    onNext();
  }
  };

  return (
    
    <div  >

    
        <div className="">
          <h1>Search Customer</h1>

          <Combobox 
            items={customers}
            defaultValue={customers[0].phone}
            onValueChange={(value) => {
              const found = customers.find((c) => c.phone === value);
              if (found) setSelectedCustomer(found);
            }}
          >
            <ComboboxTrigger
              render={
                <Button
                  variant="outline"
                  className="w-lg px-2 justify-between font-normal "
                >
                  <ComboboxValue>
                    {selectedCustomer.first_name} /{selectedCustomer.last_name}{" "}
                    /{selectedCustomer.phone} /{selectedCustomer.address} /
                    {selectedCustomer.document}
                  </ComboboxValue>
                </Button>
              }
            />

            <ComboboxContent>
              <ComboboxInput  showTrigger={false} placeholder="Search" />
              <ComboboxEmpty>No items found.</ComboboxEmpty>

              <ComboboxList>
                {(item) => (
                  <ComboboxItem key={item.phone} value={item.phone}>
                    {item.first_name} / {item.last_name} / {item.phone} /{" "}
                    {item.address} / {item.document}
                  </ComboboxItem>
                )}
              </ComboboxList>
            </ComboboxContent>
          </Combobox>
        </div>
        <div className="grid grid-cols-3 p-5 ">
          <div className="">
            <p className="text-[10px] font-bold">
              {selectedCustomer.first_name} {selectedCustomer.last_name}
            </p>
            <p className="text-[10px]">{selectedCustomer.phone}</p>
          </div>
          <div className="">
            <p className="text-[10px] text-gray-400 font-bold">Address</p>
            <p className="text-[10px]">{selectedCustomer.address}</p>
          </div>
          <div className="">
            <p className="text-[10px] text-gray-400 font-bold">Document Type</p>
            <p className="text-[10px]">{selectedCustomer.document}</p>
          </div>
        </div>
      
      <div className="px-5  flex justify-end ">
        <Button className="bg-blue-800 text-white w-fit rounded-sm"  type="button" onClick={handleSubmit}>
          Continue
        </Button>
      </div>
      </div>
    
  );
}
export default FirstForm;




