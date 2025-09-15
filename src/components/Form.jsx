import React, { useEffect, useState } from 'react'

const Form = ({addTodo,edit,updateTodo}) => {

  const [text,setText]=useState("")
  
  
  const handleSubmit=(e)=>{
    e.preventDefault()
    if(!edit.isEdit){
      addTodo(text)
    }else{
      updateTodo({id:edit.todo.id,text})
    }
    setText("")
  }
useEffect(()=>{
  setText(edit.todo.text)
},[edit])

  return (
  <form onSubmit={(e)=>handleSubmit(e)} className='w-full border border-gray-300 mt-8 p-5 rounded-md ' >
    <input value={text} onChange={(e)=>setText(e.target.value)} className='w-full px-2 border py-2 border-gray-300 rounded-md' type="text" required placeholder='Enter Your Task' />
    <button className='bg-black text-white w-full my-4 h-8 rounded-md hover:bg-gray-800 cursor-pointer'>Save</button>
  </form>
  )
}

export default Form