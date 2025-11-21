import { useEffect, useState } from "react";
import { getTasks, createTask, updateTask, deleteTask } from "./api";
import "./index.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("All");
  const [title, setTitle] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [editing, setEditing] = useState(null);

  const loadTasks = async (status = filter) => {
    try {
      const res = await getTasks(status);
      setTasks(res.data);
    } catch (err) {
      console.error(err);
      alert("Không load được tasks. Kiểm tra API.");
    }
  };

  useEffect(() => {
    loadTasks(filter);
  }, [filter]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title || !dueDate) {
      alert("Nhập đầy đủ Task và Due-date");
      return;
    }

    try {
      if (editing) {
        await updateTask(editing.id, {
          ...editing,
          title,
          dueDate,
        });
        setEditing(null);
      } else {
        await createTask({ title, dueDate });
      }
      setTitle("");
      setDueDate("");
      loadTasks();
    } catch (err) {
      console.error(err);
      alert("Lỗi khi lưu task");
    }
  };

  const handleEdit = (task) => {
    setEditing(task);
    setTitle(task.title);
    setDueDate(task.dueDate.slice(0, 10));
  };

  const handleToggleStatus = async (task) => {
    try {
      const newStatus = task.status === "Doing" ? "Done" : "Doing";
      await updateTask(task.id, { ...task, status: newStatus });
      loadTasks();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Xóa task này?")) return;
    try {
      await deleteTask(id);
      loadTasks();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="page">
      <div className="card">
        <header className="card-header">
          <div>
            <h1>Quản lý Task cá nhân</h1>
            <p className="subtitle">
              Lên kế hoạch mỗi ngày! 
            </p>
          </div>
          <span className="badge">
            {tasks.length} task{tasks.length !== 1 ? "s" : ""}
          </span>
        </header>

        <form className="task-form" onSubmit={handleSubmit}>
          <div className="field-group">
            <label>Task</label>
            <input
              placeholder="VD: Học Web API, ôn thi, dọn phòng..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          <div className="field-group">
            <label>Due-date</label>
            <input
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
            />
          </div>

          <button type="submit" className="btn primary">
            {editing ? "💾 Cập nhật" : "➕ Thêm task"}
          </button>
        </form>

        <div className="toolbar">
          <div className="filter">
            <span>Lọc trạng thái:</span>
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            >
              <option value="All">Tất cả</option>
              <option value="Doing">Đang làm</option>
              <option value="Done">Hoàn thành</option>
            </select>
          </div>
        </div>

        <div className="table-wrapper">
          <table className="task-table">
            <thead>
              <tr>
                <th>Task</th>
                <th>Due-date</th>
                <th>Trạng thái</th>
                <th style={{ textAlign: "right" }}>Hành động</th>
              </tr>
            </thead>
            <tbody>
              {tasks.length === 0 && (
                <tr>
                  <td colSpan="4" className="empty">
                    Chưa có task nào. Thêm 1 task mới thử xem 😌
                  </td>
                </tr>
              )}
              {tasks.map((t) => (
                <tr key={t.id}>
                  <td>{t.title}</td>
                  <td>
                    {new Date(t.dueDate).toLocaleDateString("vi-VN", {
                      day: "2-digit",
                      month: "2-digit",
                      year: "numeric",
                    })}
                  </td>
                  <td>
                    <span
                      className={
                        "status-pill " +
                        (t.status === "Doing" ? "doing" : "done")
                      }
                      onClick={() => handleToggleStatus(t)}
                      title="Click để đổi trạng thái"
                    >
                      {t.status === "Doing" ? "Đang làm" : "Hoàn thành"}
                    </span>
                  </td>
                  <td className="actions">
                    <button
                      className="btn ghost"
                      onClick={() => handleEdit(t)}
                    >
                      ✏️ Sửa
                    </button>
                    <button
                      className="btn danger"
                      onClick={() => handleDelete(t.id)}
                    >
                      🗑 Xóa
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default App;
