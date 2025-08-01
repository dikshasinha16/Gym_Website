import React from 'react'

const Card = ({label, value, icon}) => {
  return (
    <div className='bg-gray-800 rounded-xl p-4 w-28 text-center shadow-lg'>
        <div className='text-2xl mb-2'>{icon}</div>
        <div className='text-lime-400 font-bold text-lg'>{value}</div>
        <div className='text-xs text-gray-400'>{label}</div>
    </div>
  );
};

export default Card;