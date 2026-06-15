import React, { useEffect, useState } from 'react';
import API from '../api';
import './TaskList.css'; // 👈 Import the CSS file

export default function TaskList() {
  const [tasks, setTasks] = useState([]);

  // Fetch tasks on mount
  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const { data } = await API.get('/tasks');
        setTasks(data);
      } catch (err) {
        console.error('Error fetching tasks:', err.message);
      }
    };
    fetchTasks();
  }, []);

  // Mark task as done
  const markDone = async (id) => {
    try {
      const { data } = await API.put(`/tasks/${id}`, { status: 'done' });
      setTasks(tasks.map((t) => (t._id === id ? data : t)));
    } catch (err) {
      console.error('Error updating task:', err.message);
    }
  };

  // Delete task
  const deleteTask = async (id) => {
    try {
      await API.delete(`/tasks/${id}`);
      setTasks(tasks.filter((t) => t._id !== id));
    } catch (err) {
      console.error('Error deleting task:', err.message);
    }
  };

  return (
    <div className="task-list">
      <h2>Your Tasks</h2>
      {tasks.length === 0 ? (
        <p>No tasks yet. Add one above!</p>
      ) : (
        tasks.map((task) => (
          <div
            key={task._id}
            className={`task-item ${task.status === 'done' ? 'done' : ''}`}
          >
            <span className="task-title">{task.title}</span>
            <div className="task-buttons">
              {task.status !== 'done' && (
                <button
                  className="done-btn"
                  onClick={() => markDone(task._id)}
                >
                  Done
                </button>
              )}
              <button
                className="delete-btn"
                onClick={() => deleteTask(task._id)}
              >
                Delete
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}
