import React, { useState, useEffect } from "react";
import SubHeader from "./Components/Subheader";
import Header from "./Components/Header";
import "./App.css";
import axios from "axios";

const api = "https://mocki.io/v1/5af01e4d-ed9f-4ed5-871f-2c7477860e25";

function App() {
  const [todoItems, setTodoItems] = useState([]);
  const [newTask, setNewTask] = useState(""); // input state

  useEffect(() => {
    axios
      .get(api)
      .then((response) => {
        const todos = response.data.map((item) => ({
          id: item.id,
          text: item.title,
          completed: item.completed || false,
        }));
        setTodoItems(todos);
      })
      .catch((error) => {
        console.error("Error fetching todos:", error);
      });
  }, []);

  const toggleTask = (id) => {
    const updated = todoItems.map((item) =>
      item.id === id
        ? { ...item, completed: !item.completed }
        : item
    );
    setTodoItems(updated);
  };

  const removeCompleted = () => {
    const filtered = todoItems.filter((item) => !item.completed);
    setTodoItems(filtered);
  };


  const addTask = () => {
    if (newTask.trim() === "") return;

    const newItem = {
      id: Date.now(), 
      text: newTask,
      completed: false,
    };

    setTodoItems([...todoItems, newItem]);
    setNewTask(""); 
  };

  const hasCompleted = todoItems.some((item) => item.completed);

  return (
    <div>
      <Header />
      <div>
        <input
          type="text"
          placeholder="Enter new task"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") addTask();
          }}
        />
        <button onClick={addTask}>Add</button>
      </div>

      <SubHeader items={todoItems} onToggle={toggleTask} />

      {hasCompleted && (
        <button onClick={removeCompleted}>
          Remove Completed
        </button>
      )}
    </div>
  );
}

export default App;