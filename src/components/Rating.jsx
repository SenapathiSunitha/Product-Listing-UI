import React from "react";
import { StarIcon } from "@heroicons/react/24/solid";

export default function Rating({value=0, count=0}){
  const rounded = Math.round(value);
  return (
    <div className="flex items-center gap-1.5">
      <div className="flex">
        {Array.from({length:5}).map((_,i)=>(
          <StarIcon key={i} className={`w-4 h-4 ${i < rounded ? 'text-yellow-400' : 'text-gray-300'}`} />
        ))}
      </div>
      <div className="text-xs text-subtle font-medium">{value.toFixed(1)} ({count})</div>
    </div>
  );
}