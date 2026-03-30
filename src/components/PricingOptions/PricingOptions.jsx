import React, { use } from "react";
import PricingCard from "../PricingCard/PricingCard";
import DaisyPricingCard from "../DaisyPricingCard/DaisyPricingCard";

const PricingOptions = ({ pricingPromise }) => {
  const pricingData = use(pricingPromise);
  //   console.log(pricingData);
  return (
    <div>
      <h2
        className=" text-5xl mt-2 ml-5 mb-4
      "
      >
        Get the Suscribtions
      </h2>
      <div
        className="grid md:grid-cols-2 lg:grid-cols-4  gap-5 mx-6"
      >
        {/* {pricingData.map((pricing) => (
          <PricingCard key={pricing.id} pricing={pricing}></PricingCard>
        ))} */}
        {
            pricingData.map(pricing=><DaisyPricingCard key={pricing.id} pricing={pricing}></DaisyPricingCard>)
        }
      </div>
    </div>
  );
};

export default PricingOptions;
