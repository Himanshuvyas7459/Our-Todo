import React from 'react'

const ListItem = ({todo , removeTodo,editTodo}) => {
  return (
    <li className='relative bg-gray-200 my-2 rounded-md'>
      <div className='p-2'>
        <p className='font-semibold'>ID: {todo.id} </p>
        <h2 className='text-2xl font-bold'>{todo.text}</h2>
      </div>
        <div className=' px-100 '>
          <button onClick={()=>editTodo(todo)} className='absolute top-5 right-16  bg-yellow-400 p-1 rounded-md hover:bg-yellow-300 cursor-pointer'>Edit</button>
          <button onClick={()=>removeTodo(todo.id)} className=' absolute top-5 right-5 bg-red-600 p-1 mx-2 rounded-md hover:bg-red-500 cursor-pointer'>Del</button>
        </div>
    </li>
  )
}

export default ListItem