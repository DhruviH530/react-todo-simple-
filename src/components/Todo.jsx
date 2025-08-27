import React, { useState } from 'react';
import './Todo.css';


const Todo = () => {
  const [task, setTask] = useState('');  
  const [tasks, setTasks] = useState([]);

  // Input change handler
  const inputChange = (e) => {
    setTask(e.target.value);
  };

  // Form submit handler
  const handleSubmit = (e) => {
    e.preventDefault();
    if (task.trim() !== '') {  
      setTasks([...tasks, task]);  
      setTask('');  
    }
  };

  // Handle delete of task
  const handleDelete = (index) => {
    const newTasks = tasks.filter((_, i) => i !== index); 
    setTasks(newTasks);  
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <label htmlFor='task'>Enter Task :</label>
        <input
          type='text'
          id='task'
          value={task}
          onChange={inputChange}
        />
        <button type='submit'>Add</button>
      </form>

      {/* Display tasks */}
      <div>
        {tasks.map((task, index) => (
          <div key={index}>
            <span>{task}</span>
            <button onClick={() => handleDelete(index)}>Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Todo;
