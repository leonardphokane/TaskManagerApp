import React, { useState } from 'react';
import API from '../api';
import './TaskForm.css'; // 👈 Import the CSS file

export default function TaskForm({ onTaskCreated }) {
  const [form, setForm] = useState({
    title: '',
    description: '',
    status: 'in-progress',
    dueDate: ''
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await API.post('/tasks', form);
      onTaskCreated(data); // notify parent to refresh list
      setForm({ title: '', description: '', status: 'in-progress', dueDate: '' });
    } catch (err) {
      console.error('Error creating task:', err.message);
    }
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <input
        name="title"
        placeholder="Task Title"
        value={form.title}
        onChange={handleChange}
      />
      <input
        name="description"
        placeholder="Description"
        value={form.description}
        onChange={handleChange}
      />
      <select name="status" value={form.status} onChange={handleChange}>
        <option value="in-progress">In Progress</option>
        <option value="done">Done</option>
      </select>
      <input
        type="date"
        name="dueDate"
        value={form.dueDate}
        onChange={handleChange}
      />
      <button type="submit">Add Task</button>
    </form>
  );
}
