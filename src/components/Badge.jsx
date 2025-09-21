import React from "react";

export default function Badge({children, type='default'}){
  if(type === 'hot') {
    return <span className="inline-block text-xs font-semibold bg-hot text-white px-2.5 py-1 rounded-full uppercase">{children}</span>;
  }
  return <span className="inline-block text-xs bg-gray-100 text-gray-800 px-2 py-0.5 rounded">{children}</span>;
}