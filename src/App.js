import React, { useState, useEffect } from 'react';
import io from 'socket.io-client';
import Dashboard from './components/Dashboard';
import PlanForm from './components/PlanForm';
import './App.css';

const socket = io('http://localhost:5000');

function App() {
  const [tasks, setTasks] = useState([]);
  const [plans, setPlans] = useState([]);
  const [currentView, setCurrentView] = useState('dashboard');

  useEffect(() => {
    socket.on('heartbeat', (data) => {
      console.log('Heartbeat:', data);
    });

    // Fetch initial data
    fetchTasks();
    fetchPlans();

    return () => {
      socket.off('heartbeat');
    };
  }, []);

  const fetchTasks = async () => {
    // Placeholder: fetch from backend
    setTasks([]);
  };

  const fetchPlans = async () => {
    // Placeholder
    setPlans([]);
  };

  const submitTask = (task) => {
    socket.emit('submitTask', task);
  };

  return (
    <div className="App">
      <nav>
        <button onClick={() => setCurrentView('dashboard')}>Dashboard</button>
        <button onClick={() => setCurrentView('plan')}>Create Plan</button>
      </nav>
      {currentView === 'dashboard' && <Dashboard tasks={tasks} onSubmitTask={submitTask} />}
      {currentView === 'plan' && <PlanForm onSavePlan={(plan) => console.log('Save plan:', plan)} />}
    </div>
  );
}

export default App;
