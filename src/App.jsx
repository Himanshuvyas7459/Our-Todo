import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import NavBar from './components/NavBar'
import Form from './components/Form'
import ListGroup from './components/ListGroup'

const App = ()=>{

const [todos,setTodos]=useState([])

const [edit, setEdit]=useState({
  todo:{},
  isEdit: false
})

// RemoveTodo
const removeTodo=(id)=>{
  setTodos(todos.filter(item=>{
    if(item.id !==id){
      return item
    }
  }))
}

// AddTodo
const addTodo=(text)=>{
setTodos([{id:crypto.randomUUID(),text : text},...todos])
}
  
//EditTodo
const editTodo=(todo)=>{
 setEdit({
  todo:todo,
  isEdit:true
})
}

//updateTodo
const updateTodo=(updatedTodo)=>{
  setTodos(todos.map(item=>item.id===updatedTodo.id ? updatedTodo : item))
  setEdit({todo:{},isEdit:false})
}
  return (
    <>
    <NavBar/>
    <div className='p-5'>
    <Form addTodo={addTodo} edit={edit} updateTodo={updateTodo}/>
    </div>
    <div className='p-5'>
    <ListGroup todos={todos} removeTodo={removeTodo} editTodo={editTodo} />
    </div>
    </>
  )
}

export default App
