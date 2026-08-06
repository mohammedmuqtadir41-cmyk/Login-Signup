import React from 'react'

const todoList = ({todos}) => {
    if(todoList === 0){
        return <p>No tasks yet please add some tasks</p>
    }
  return (
    <div>
        {todos.map((todo) => {
            <todoItem todo = {todo} />
        })}
    </div>
  )
}

export default todoList;