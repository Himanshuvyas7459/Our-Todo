import React from 'react'
import ListItem from './ListItem'

const ListGroup = ({todos,removeTodo,editTodo}) => {

  return (
      <ul className='w-full border border-gray-300 my-2 p-5 rounded-md'>
       {
         todos.map(todo=>{
           return(
             <ListItem key={todo.id} todo={todo} removeTodo={removeTodo} editTodo={editTodo}/>
         )
        })
      }
      </ul>
  )
}

export default ListGroup