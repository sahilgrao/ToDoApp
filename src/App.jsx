import { useState } from "react";
import "./styles.css";
import { NewToDoForm } from "./NewToDoForm.jsx";

export default function App() {

  const [todos, setTodos] = useState([]) // this will strore the todos as an array

  function AddToDo(title){
     setTodos(currentTodos =>{
        return [...currentTodos, {id: crypto.randomUUID(), title:newItem, completed: false}]
      })
  }
  function toggleTodo(id, completed){
    setTodos(currentTodos =>{
      return currentTodos.map(todo =>{
        if(todo.id === id){
          return {...todo, completed}
        }
        return todo
      })
    })
  }

  function deleteTodo(id){
    setTodos(currentTodos =>{
      return currentTodos.filter(todo => todo.id !== id)
    })
  }

  return( 
    //OnSubmit is just a prop name, you can give it any name. This passes the AddToDo function to the NewToDoForm component 
    <>
    <NewToDoForm OnSubmit = {AddToDo} />  
    <h1 className = "header">Todo list</h1>
    <ul className="list">
      {todos.length === 0 && "No todos yet"}
      {todos.map(todo =>{
        return (
        <li key ={todo.id}>
        <label>
          <input type="checkbox" 
          checked={todo.completed} 
          onChange={e => toggleTodo(todo.id, e.target.checked)} 
          />
          {todo.title}
        </label>
        <button 
         onClick ={() => deleteTodo (todo.id)} // this is an arrow function to avoid immediate invocation 
         // onClick = {deleteTodo(todo.id)}  <- wrong way, this will call the function immediately during render
         className="btn btn-danger"
        >Delete
        </button>
      </li>
        )
      })}
    </ul>
    </>
  )
}