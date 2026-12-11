import axios from "axios";
import { useEffect, useState } from "react";
import { BACKEND_URL } from "../config";
import { useNavigate } from "react-router-dom";

interface Task {
  id: number;
  title: string;
  completed: boolean;
}

const Dashboard = () => {
  const [task, setTask] = useState<Task[]>([]);
  const [title, setTitle] = useState("");
  const [loading, setLoading] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editTitle, setEditTitle] = useState("");

  const navigate = useNavigate();

  const token = localStorage.getItem("token");

  const config = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };

  // FETCH TASKS
  const fetchTask = async () => {
    setLoading(true);

    try {
      const res = await axios.get(`${BACKEND_URL}/tasks`, config);

      setTask(res.data.tasks);
    } catch (error) {
      if (axios.isAxiosError(error) && error.response?.status === 401) {
        logout();
      } else {
        alert("Error while fetching tasks");
      }
    } finally {
      setLoading(false);
    }
  };

  // ADD TASK
  const addTask = async () => {
    if (!title.trim()) return;

    try {
      await axios.post(`${BACKEND_URL}/tasks`, { title }, config);

      setTitle("");
      await fetchTask();
    } catch (error) {
      alert("Error while inserting task");
    }
  };

  // UPDATE TASK TITLE
  const updateTask = async (t: Task) => {
    if (!editTitle.trim()) return;

    try {
      await axios.put(
        `${BACKEND_URL}/tasks/${t.id}`,
        {
          title: editTitle,
          completed: t.completed,
        },
        config,
      );

      setEditingId(null);
      setEditTitle("");
      await fetchTask();
    } catch (error) {
      alert("Error while updating task");
    }
  };

  // DELETE TASK
  const onDelete = async (x: Task) => {
    try {
      await axios.delete(`${BACKEND_URL}/tasks/${x.id}`, config);

      await fetchTask();
    } catch (error) {
      alert("Error while deleting task");
    }
  };

  // TOGGLE COMPLETION
  const toggleTask = async (t: Task) => {
    try {
      await axios.put(
        `${BACKEND_URL}/tasks/${t.id}`,
        {
          title: t.title,
          completed: !t.completed,
        },
        config,
      );

      await fetchTask();
    } catch (error) {
      alert("Error while updating task");
    }
  };

  // LOGOUT
  const logout = () => {
    localStorage.removeItem("token");
    navigate("/signin");
  };

  // FETCH TASKS ON MOUNT
  useEffect(() => {
    if (!token) {
      navigate("/signin");
      return;
    }

    fetchTask();
  }, []);

  return (
    <div>
      <h1>My Task Manager</h1>

      <button onClick={logout}>Logout</button>

      <div>
        <input
          type="text"
          placeholder="Enter new task"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <button onClick={addTask}>Add Task</button>
      </div>

      <hr />

      {loading && <p>Loading tasks...</p>}

      {!loading && task.length === 0 && <p>No tasks available</p>}

      <ul>
        {task.map((x) => (
          <li key={x.id}>
            <input
              type="checkbox"
              checked={x.completed}
              onChange={() => toggleTask(x)}
            />

            {editingId === x.id ? (
              <>
                <input
                  type="text"
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                />

                <button onClick={() => updateTask(x)}>Save</button>

                <button onClick={() => setEditingId(null)}>Cancel</button>
              </>
            ) : (
              <>
                {x.title}

                <button
                  onClick={() => {
                    setEditingId(x.id);
                    setEditTitle(x.title);
                  }}
                >
                  Update
                </button>
              </>
            )}

            <button onClick={() => onDelete(x)}>Delete</button>
          </li>
        ))}
      </ul>

      <hr />

      <p>Total tasks: {task.length}</p>

      <p>Completed tasks: {task.filter((x) => x.completed).length}</p>
    </div>
  );
};

export default Dashboard;
