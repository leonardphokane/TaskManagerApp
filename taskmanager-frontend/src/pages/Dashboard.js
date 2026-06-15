import React, { useState } from 'react';
import TaskForm from '../components/TaskForm';
import TaskList from '../components/TaskList';
import './Dashboard.css';

export default function Dashboard() {
  const [refresh, setRefresh] = useState(false);

  const handleTaskCreated = () => {
    setRefresh(!refresh);
  };

  return (
    <div className="dashboard">
      <div className="dashboard-content">
        <TaskForm onTaskCreated={handleTaskCreated} />
        <TaskList key={refresh} />
      </div>
    </div>
  );
}
