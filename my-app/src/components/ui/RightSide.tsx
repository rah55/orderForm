import Paragrapgh from "../Paragrapgh";

function RightSide() {
  return (
    <div className="p-5 ">
      <div className="flex flex-col items-center gap-4">
        <h1 className="font-bold">Quick Tips</h1>
        <img
          className="h-50"
          src="https://cdn-icons-png.freepik.com/512/820/820750.png"
          alt="box"
        />
      </div>
      <div>
        <div>
          <h1 className="font-bold text-xs">Dead Weight:</h1>
          <Paragrapgh p1="Dead weight (or dry weight) refers to the actual weight of the package in kilograms." />
        </div>
        <div>
          <h1 className="font-bold text-xs">
            Volumetric Weight:(L x W x H / 5000)
          </h1>
          <Paragrapgh
            p1="Volumetric Weight (or DIM weight) is calculated based on the dimensions of the package."
            p2="The formula for calculating volumetric weight involves multiplying the length, width, and height of the package and then dividing by 5000."
          />
        </div>
        <div>
          <h1 className="font-bold text-xs">Additionally:</h1>
          <Paragrapgh
            p1="The higher value between volumetric weight and dead weight will be used for freight rate calculation."
            p2="Prices are subject to change based on fuel surcharges and courier company base rates."
            p3="The above prices exclude GST."
          />
        </div>
      </div>
    </div>
  );
}

export default RightSide;
