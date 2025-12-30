import { useState } from "react";

function App() {
  const [tasks, setTasks] = useState([]);
  const [text, setText] = useState("");
  const [time, setTime] = useState("");

  const formatTime = (time) => {
    if (!time) return "No time";

    let [hours, minutes] = time.split(":");
    hours = Number(hours);

    const ampm = hours >= 12 ? "PM" : "AM";
    hours = hours % 12 || 12;

    return `${hours}:${minutes} ${ampm}`;
  };

  const addTask = () => {
    if (text.trim() === "") {
      alert("you did'nt entered any Task");
      return;
    }

    const newTask = {
      id: Date.now(),
      text,
      time: formatTime(time),
      completed: false,
    };

    setTasks([...tasks, newTask]);
    setText("");
    setTime("");
  };

  const completeTask = (id) => {
    const ok = window.confirm(
      "Are you sure you completed this task?"
    );
    if (!ok) return;

    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: true } : task
      )
    );
  };

  const removeTask = (id) => {
    const ok = window.confirm(
      "Are you sure you want to remove this task?"
    );
    if (!ok) return;

    setTasks(tasks.filter((task) => task.id !== id));
  };

  return (
    <div className="container">
      <h1>Today To-Do</h1>

      <div className="add-section">
        <h2>Add Task</h2>

        <input
          type="text"
          placeholder="Enter task"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />

        <input
          type="time"
          value={time}
          onChange={(e) => setTime(e.target.value)}
        />

        <button className="add-btn" onClick={addTask}>
          Add Task
        </button>
      </div>

      <div className="list-section">
        <h2>Today Tasks</h2>

        {tasks.length === 0 && (
          <p className="empty">No tasks added yet</p>
        )}

        <ul>
          {tasks.map((task, index) => (
            <li
              key={task.id}
              className={task.completed ? "completed" : ""}
            >
              <div className="task-text">
                <span className="task-number">
                  {index + 1}.
                </span>
                <span className="task-title">
                  {task.text}
                </span>
                <small className="task-time">
                  <t></t>
                  {task.time}
                </small>
              </div>

              <div className="actions">
                <button
                  className="complete-btn"
                  onClick={() => completeTask(task.id)}
                >
                  ✅
                </button>

                <button
                  className="remove-btn"
                  onClick={() => removeTask(task.id)}
                >
                  ❌
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;
