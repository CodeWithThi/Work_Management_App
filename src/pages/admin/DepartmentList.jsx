import { useEffect, useState } from "react";
import apiClient from "../../services/apiClient";
import DepartmentForm from "./DepartmentForm";

function DepartmentItem({ dept, all, onEdit, onDelete }) {
  const children = all.filter((d) => d.Parent_D_ID === dept.D_ID);

  return (
    <li>
      <div>
        <b>{dept.D_Name}</b> ({dept.Status})
        <button onClick={() => onEdit(dept)}>Sửa</button>
        <button onClick={() => onDelete(dept.D_ID)}>Xoá</button>
      </div>

      {children.length > 0 && (
        <ul style={{ marginLeft: 20 }}>
          {children.map((c) => (
            <DepartmentItem
              key={c.D_ID}
              dept={c}
              all={all}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))}
        </ul>
      )}
    </li>
  );
}

export default function DepartmentList() {
  const [list, setList] = useState([]);
  const [editing, setEditing] = useState(null);
  const [error, setError] = useState("");

  const load = async () => {
    const res = await apiClient.get("/departments");
    if (res.ok === false) {
      setError(
        res.status === 403 ? "Không có quyền xem phòng ban" : res.message
      );
      return;
    }
    setList(res.data.data || []);
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    load();
  }, []);

  const remove = async (id) => {
    if (!window.confirm("Xoá phòng ban?")) return;
    const res = await apiClient.delete(`/departments/${id}`);
    if (res.ok !== false) load();
  };

  const roots = list.filter((d) => !d.Parent_D_ID);

  return (
    <div>
      <h2>Phòng ban</h2>
      {error && <p style={{ color: "red" }}>{error}</p>}

      <DepartmentForm
        editing={editing}
        onDone={() => {
          setEditing(null);
          load();
        }}
      />

      <ul>
        {roots.map((d) => (
          <DepartmentItem
            key={d.D_ID}
            dept={d}
            all={list}
            onEdit={setEditing}
            onDelete={remove}
          />
        ))}
      </ul>
    </div>
  );
}
