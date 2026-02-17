import React, { useState } from 'react'

const App = () => {
  const [title, setTitle] = useState('')
  const [detail, setDetail] = useState('')
  const [task, setTask] = useState([])

  function btnClicked(e)
  {
    e.preventDefault()
    
    const copyTask = [...task]
    copyTask.push({title, detail})
    setTask(copyTask)
    
    setTitle('')
    setDetail('')
  }

  const deleteNote = (idx) => {
    const copyTask = [...task];

    copyTask.splice(idx, 1)

    setTask(copyTask)
  }

  return (
    <div className='h-screen bg-black flex'>
      <div className='w-1/2 p-5 flex flex-col'>
        <h2 className='p-5 text-4xl text-white font-semibold'>Add Notes</h2>
        <form onSubmit={btnClicked} className='flex flex-col mt-10 gap-10'>
        <input
        type='text'
        placeholder='Enter Notes Heading'
        className='text-gray-200 text-xl h-20 p-5 border-solid border-4 border-white'
        value={title}
        onChange={(e)=> {
          return setTitle(e.target.value)}}
        ></input>
        <textarea
        placeholder='Write Details'
        className='text-gray-200 text-xl h-50 p-5 border-solid border-4 border-white'
        value={detail}
        onChange={(e)=> {
          return setDetail(e.target.value)}}
        ></textarea>
        <button className='active:bg-blue-200 active:scale-50 h-20 text-3xl font-semibold bg-white text-black'>Add Note</button>
        </form>
      </div>
      <div className='w-1/2 bg-black border-l border-white'>
        <h2 className='text-white text-4xl m-5 font-semibold'>Recent Notes</h2>
        <div className='flex flex-wrap gap-2'>
          {task.map(function(elem, idx){
            return <div key={idx} className="relative bg-cover rounded-xl h-52 w-40 m-5  bg-[url('https://static.vecteezy.com/system/resources/previews/037/152/677/non_2x/sticky-note-paper-background-free-png.png')]  text-black p-5">
              <h3 className='text-center text-2xl font-bold'>{elem.title}</h3>
              <hr></hr>
              <p className='text-start text-gray-400 text-xs mt-2'>{elem.detail}</p>
              <button onClick={() => {
                deleteNote(idx)
              }} className='absolute bottom-1 left-4 w-[80%] cursor-pointer active:scale-95 bg-red-500 py-1 text-xs rounded font-bold text-white'>Delete</button> 
            </div>
          })}
        </div>
      </div>
    </div>
  )
}

export default App
