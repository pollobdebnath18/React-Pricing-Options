import { BadgeCheck, Check } from 'lucide-react';
import React from 'react';

const PricingFeature = ({feature}) => {
    console.log(feature)
    return (
        <div className=''>
            <p className=' flex mt-1 gap-3'><BadgeCheck></BadgeCheck> {feature}</p>
        </div>
    );
};

export default PricingFeature;