import React, { useEffect, useState } from "react";
import { Pencil, Square, CheckSquare, Trash2 } from "lucide-react";

type Data = {
  id: string;
  task: string;
  isCompleted: "pending" | "completed";
};

export default function App() {
  const [input, setInput] = useState<string>("");
  const [tasks, setTask] = useState<Data[]>([]);

  // Load Tasks From Local Storage
  useEffect(() => {
    const savedTasks = localStorage.getItem("tasks");

    if (savedTasks) {
      setTask(JSON.parse(savedTasks));
    }
  }, []);

  // Save Tasks To Local Storage
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  function handleAddTask() {
    if (!input.trim()) return;

    const newTask: Data = {
      id: crypto.randomUUID(),
      task: input,
      isCompleted: "pending",
    };

    setTask([...tasks, newTask]);
    setInput("");
  }

  function handleToggle(id: string) {
    setTask(
      tasks.map((task) =>
        task.id === id
          ? {
              ...task,
              isCompleted:
                task.isCompleted === "pending"
                  ? "completed"
                  : "pending",
            }
          : task
      )
    );
  }

  function handleDelete(id: string) {
    setTask(tasks.filter((task) => task.id !== id));
  }

  function handleEdit(id: string) {
    const updatedTask = prompt("Enter updated task");

    if (!updatedTask?.trim()) return;

    setTask(
      tasks.map((task) =>
        task.id === id
          ? {
              ...task,
              task: updatedTask,
            }
          : task
      )
    );
  }

  return (
    <>
      <div className="container">
        <section className="task-section">
          <input
            className="task-input"
            type="text"
            placeholder="add new task ..."
            value={input}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              setInput(e.currentTarget.value)
            }
          />

          <button
            className="add-task-btn"
            onClick={handleAddTask}
          >
            add Task
          </button>
        </section>

        <section className="display-task">
          <ul>
            {tasks.map((task) => (
              <li
                key={task.id}
                className="each-task"
              >
                <article className="each-task-article">
                  <div className="div-checkbox">
                    <button
                      onClick={() => handleToggle(task.id)}
                    >
                      {task.isCompleted === "completed" ? (
                        <CheckSquare color="green" />
                      ) : (
                        <Square color="gray" />
                      )}
                    </button>

                    <span
                      style={{
                        textDecoration:
                          task.isCompleted === "completed"
                            ? "line-through"
                            : "none",
                        opacity:
                          task.isCompleted === "completed"
                            ? 0.6
                            : 1,
                      }}
                    >
                      {task.task}
                    </span>
                  </div>

                  <div className="div-edit-del">
                    <span
                      className={
                        task.isCompleted === "completed"
                          ? "completed"
                          : "pending"
                      }
                    >
                      {task.isCompleted}
                    </span>

                    <button
                      onClick={() => handleEdit(task.id)}
                    >
                      <Pencil
                        size={20}
                        color="gray"
                      />
                    </button>

                    <button
                      onClick={() => handleDelete(task.id)}
                    >
                      <Trash2
                        size={20}
                        color="red"
                      />
                    </button>
                  </div>
                </article>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}