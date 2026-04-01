import React, { useState } from 'react';

function Dashboard({ tasks, onSubmitTask }) {
  const [newTask, setNewTask] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (newTask.trim()) {
      onSubmitTask({ description: newTask, status: 'pending' });
      setNewTask('');
    }
  };

  return (
    <div>
      <h1>Warden Dashboard</h1>
      <h2>Tasks</h2>
      <ul>
        {tasks.map((task, index) => (
          <li key={index}>
            {task.description} - {task.status}
            {/* Disable edit/close if in execution block */}
            <button disabled={false}>Edit</button>
            <button disabled={false}>Close</button>
          </li>
        ))}
      </ul>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          placeholder="Add new task"
        />
        <button type="submit">Submit Task</button>
      </form>
      <p>Submit at least 16 tasks to silence 05:00 alarm.</p>
    </div>
  );
}

export default Dashboard;