"use client";
import React, { useState, useEffect } from 'react';
import TodoItem from "@/components/todoitem";
import axios from 'axios';

interface Task {
  _id?: string | number;
  id?: string | number;
  text: string;
}

export default function TodoPage() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [inputValue, setInputValue] = useState('');
  
  // Track which task is being edited and its new text
  const [editingId, setEditingId] = useState<string | number | null>(null);
  const [editingText, setEditingText] = useState('');

  const fetchTasks = async () => {
    try {
      const response = await axios.get("/api/tasks");
      setTasks(response.data); 
    } catch (error) {
      console.error("Error fetching tasks:", error);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const addTask = async () => {
    if (!inputValue.trim()) return;
    try {
      await axios.post("/api/tasks", { text: inputValue });
      setInputValue("");    
      await fetchTasks();  
    } catch (error) {
      console.error("Error adding task:", error);
    }
  };

  const deleteTask = async (taskId: string | number | undefined) => {
    if (!taskId) return;
    try {
      await axios.delete("/api/tasks", {
        data: { id: taskId }
      });
      await fetchTasks();   
    } catch (error) {
      console.error("Error deleting task:", error);
    }
  };

  // Start edit mode for a specific task
  const startEditing = (taskId: string | number, currentText: string) => {
    setEditingId(taskId);
    setEditingText(currentText);
  };

  // Cancel edit mode
  const cancelEditing = () => {
    setEditingId(null);
    setEditingText('');
  };

  // Save the edited task to your API backend
  const saveTask = async (taskId: string | number) => {
    if (!editingText.trim()) return;
    try {
      await axios.put("/api/tasks", {
        id: taskId,
        text: editingText
      });
      setEditingId(null);
      setEditingText('');
      await fetchTasks();
    } catch (error) {
      console.error("Error updating task:", error);
    }
  };

  return (
      <main
  style={{
    display: "grid",
    placeItems: "center",
    minHeight: "100vh",

    backgroundImage:
      "url('https://images.unsplash.com/photo-1506744038136-46273834b3fb')",

    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",

    padding: "20px",
  }}
>


      <div
    style={{
      width: "100%",
      maxWidth: "600px",

      background: "rgba(0,0,0,0.35)",
      backdropFilter: "blur(10px)",

      borderRadius: "25px",

      padding: "40px",

      boxShadow: "0 8px 32px rgba(0,0,0,0.3)",

      color: "white",
    }}
  ><h1
      style={{
        textAlign: "center",
        fontSize: "3rem",
        marginBottom: "30px",
      }}
    >
      My Tasks
    </h1>

        <div style={{ display: 'flex', gap: '10px' }}>
          <input 
            type="text" 
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="let's complete another challenge!"
            style={{
              flex: 1,
              padding: '12px',
              border: '1px solid #0f56ad',
              borderRadius: '8px',
              outline: 'none'
              
            }}
          />
          <button 
            onClick={addTask}
            style={{
              padding: '0 20px',
              background: '#38bdf8',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              cursor: 'pointer',
              fontWeight: 'bold'
            }}
          >
            Add
          </button>
        </div>

        <ul style={{ padding: 0, marginTop: '10px' }}>
          {tasks.map((task, index) => {
            const taskId = task._id || task.id; 
            const isEditing = taskId === editingId;

            return (
              <TodoItem 
                key={taskId || index} 
                text={task.text} 
                isEditing={isEditing}
                editingText={editingText}
                onEditingTextChange={(value) => setEditingText(value)}
                onEdit={() => taskId && startEditing(taskId, task.text)}
                onSave={() => taskId && saveTask(taskId)}
                onCancel={cancelEditing}
                onDelete={() => deleteTask(taskId)} 
              />
            );
          })}
          {tasks.length === 0 && (
            <p style={{ textAlign: 'center', color: '#f6f9fc', fontSize: '0.9rem' }}>
              No challenges yet. Add one above!
            </p>
          )}
        </ul>
      </div>
    </main>
  );
}
