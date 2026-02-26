import React from 'react'

const App = () => {
  return (
    <div className='h-screen bg-black text-white'>
      <form action="" className='flex justify-between p-10'>
          <div className='flex w-1/2 gap-4 flex-col items-start'>
              <input 
              type="text" 
              placeholder='Enter Notes Heading' 
              className='px-5 w-full py2 border-2 rounded'
            />

            <input 
              type="text" 
              placeholder='Enter Notes Content' 
              className='px-5 w-full py-2 border-2 rounded h-20' 
            />
            <button 
              className='bg-white w-full text-black px-5 py-2 rounded '>
                Add Notes
            </button>
          </div>

          <img className='-rotate-y-180 h-50' src="https://static.vecteezy.com/system/resources/thumbnails/049/578/155/small/a-black-and-white-drawing-of-a-man-writing-png.png" alt="" />
      </form>
    </div>
  )
}

export default App
