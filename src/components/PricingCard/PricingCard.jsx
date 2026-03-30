import React from "react";
import PricingFeature from "./PricingFeature";

const PricingCard = ({ pricing }) => {
  console.log(pricing);
  const { name, price, description, features } = pricing;
  return (
    <div
      className="flex flex-col border border-amber-100 bg-gray-500 rounded-2xl p-5
        "
    >
      {/* header */}
      <div>
        <h2 className="text-4xl">{name}</h2>
        <h5>{price}</h5>
      </div>
      {/* card body */}
      <div className="flex-1">
        <p
          className="mt-2 line-clamp-2 bg-orange-500 p-2 rounded-2xl mb-5
        "
        >
          {description}
        </p>
        {features.map((feature, index) => (
          <PricingFeature key={index} feature={feature}></PricingFeature>
        ))}
      </div>
      <div>
        <button className="btn w-full mt-4 btn-primary">block</button>
      </div>
    </div>
  );
};

export default PricingCard;
