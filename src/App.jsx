import React from 'react'
import { useState } from 'react'

const App = () => {

  const [title, setTitle] = useState("")
  const [details, setDetails] = useState("")
  const [task, setTask] = useState([])
  const submitHandler = (e) => {
    e.preventDefault()
    const copyTask = [...task]
    copyTask.push({title, details})
    setTask(copyTask)
    setTitle("")
    setDetails("")

  }
  
  return (
    <div className='h-screen lg:flex bg-black text-white'>
      <form onSubmit={(e) => {{
        submitHandler(e)
      }}}  className='flex gap-4 flex-col lg:w-1/2 items-start p-10'>

              <h1 className='text-3xl font-bold'>Add Notes </h1>

              <input 
              type="text" 
              placeholder='Enter Notes Heading' 
              className='px-5 w-full py2 border-2 rounded'
              value={title}
              onChange={(e)=> {
                setTitle(e.target.value)
              }}
            />

            <textarea 
              type="text" 
              placeholder='Enter Notes Content' 
              className='px-5 w-full py-2 border-2 rounded h-20' 
              value={details}
              onChange={(e)=> {
                setDetails(e.target.value)
              }}
            />
            <button 
              className='bg-white active:scale-95 w-full text-black px-5 py-2 rounded '>
                Add Notes
            </button>
      </form>
      <div className='p-10 lg:border-l-2 lg:w-1/2 bg-gray-900'>
        <h1 className='text-3xl font-bold'>Recent Notes </h1>
        <div className='flex flex-wrap items-start justify-start h-full overflow-auto mt-5 gap-5'>
          {task.map(function(elem, idx) {
              return <div className='h-52 w-45  rounded-2xl text-black py-9 px-4 bg-[url("https://static.vecteezy.com/system/resources/previews/037/152/677/non_2x/sticky-note-paper-background-free-png.png")] bg-cover'>
                <h3 className='leading-tight text-xl font-bold'>{elem.title}</h3>
                <p className='mt-2 leading-tight text-gray-500 font-medium'>{elem.details}</p>
              </div>
            })}
          
            
          
          
          
          
        </div>
        
      </div>
      
    </div>
  )
}

export default App
