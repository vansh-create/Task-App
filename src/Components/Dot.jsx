import React from 'react'

const Dot = () => {
  return (
     <div className='bg-black rounded-full w-2 h-2 lg:w-3 lg:h-3 relative flex justify-center'>
      <div className='line h-6 lg:w-1 w-[3px] bg-black absolute bottom-1'></div>
     </div>
  )
}

export default Dot
