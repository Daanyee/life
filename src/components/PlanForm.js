import React, { useState } from 'react';

function PlanForm({ onSavePlan }) {
  const [plan, setPlan] = useState({
    title: '',
    dueDate: '',
    description: '',
    breakdowns: { days: [], hours: [], minutes: [] } // Manual breakdowns
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setPlan({ ...plan, [name]: value });
  };

  const handleBreakdownChange = (level, index, value) => {
    const newBreakdowns = { ...plan.breakdowns };
    newBreakdowns[level][index] = value;
    setPlan({ ...plan, breakdowns: newBreakdowns });
  };

  const addBreakdown = (level) => {
    const newBreakdowns = { ...plan.breakdowns };
    newBreakdowns[level].push('');
    setPlan({ ...plan, breakdowns: newBreakdowns });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSavePlan(plan);
  };

  return (
    <div>
      <h1>Create Grand Plan</h1>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="title"
          value={plan.title}
          onChange={handleChange}
          placeholder="Plan Title"
          required
        />
        <input
          type="date"
          name="dueDate"
          value={plan.dueDate}
          onChange={handleChange}
          required
        />
        <textarea
          name="description"
          value={plan.description}
          onChange={handleChange}
          placeholder="Plan Description"
        />
        <h3>Manual Breakdowns</h3>
        <div>
          <h4>Days</h4>
          {plan.breakdowns.days.map((day, index) => (
            <input
              key={index}
              type="text"
              value={day}
              onChange={(e) => handleBreakdownChange('days', index, e.target.value)}
              placeholder={`Day ${index + 1}`}
            />
          ))}
          <button type="button" onClick={() => addBreakdown('days')}>Add Day</button>
        </div>
        <div>
          <h4>Hours</h4>
          {plan.breakdowns.hours.map((hour, index) => (
            <input
              key={index}
              type="text"
              value={hour}
              onChange={(e) => handleBreakdownChange('hours', index, e.target.value)}
              placeholder={`Hour ${index + 1}`}
            />
          ))}
          <button type="button" onClick={() => addBreakdown('hours')}>Add Hour</button>
        </div>
        <div>
          <h4>Minutes</h4>
          {plan.breakdowns.minutes.map((minute, index) => (
            <input
              key={index}
              type="text"
              value={minute}
              onChange={(e) => handleBreakdownChange('minutes', index, e.target.value)}
              placeholder={`Minute ${index + 1}`}
            />
          ))}
          <button type="button" onClick={() => addBreakdown('minutes')}>Add Minute</button>
        </div>
        <button type="submit">Save Plan</button>
      </form>
    </div>
  );
}

export default PlanForm;