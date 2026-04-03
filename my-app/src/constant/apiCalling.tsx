import { useStore } from "@/store/useStore";

const { pincode, country, state } = useStore((state) => state.formData.step2);
const { currency, breadth, height, length, deadWeight,products } = useStore(
  (state) => state.formData.step3,
);

const format = {
  customer_shipping_postcode: pincode,
  customer_shipping_country_code: country,
  package_weight: deadWeight,
  package_length: length,
  package_breadth: breadth,
  package_height: height,
  csbv: 0,
  vendor_order_item: products.map((product)=>{
      vendor_order_item_id:`${Math.floor(Math.random() * 10) + 1} product.productName`,
      vendor_order_item_name: "Skiles",
      vendor_order_item_sku:
        "Valde talis centum theca sordeo curriculum considero velit debeo.",
      vendor_order_item_quantity: 34,
      vendor_order_item_unit_price: 104,
      vendor_order_item_hsn: "12345678",
      vendor_order_item_tax_rate: "0",
    }), 
  currency_code: currency,
  state_id: state,
};

function apiCalling() {
  async function sendData() {
    try {
      const apiCall = await fetch(
        "https://qa2.franchise.backend.shipgl.in/api/v1/orders/get-shipper-rates",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(format),
        },
      );
      const data = await apiCall.json();
      console.log(data);
    } catch (err) {
      console.log(err);
    }
  }
}
