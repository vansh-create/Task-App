import React from 'react'

const Section2 = () => {
  return (
     <div className="w-1/2 h-full flex flex-col gap-4 border-white border-r-2 p-6">
      <h1 className="text-4xl font-bold">Recent Notes</h1>
      <div className="w-full h-screen">
        <div className='bg-amber-100 w- text-black'>
          <div className="spiral"></div>
          <h1 className='font-semibold'>Lorem ipsum dolor sit.</h1>
          <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Corrupti ullam ipsa officiis provident praesentium, cupiditate, labore quod dolorum numquam voluptate saepe magni, minus necessitatibus voluptates?</p>
          <button>Delete</button>
        </div>
      </div>
    </div>
  )
}

export default Section2
