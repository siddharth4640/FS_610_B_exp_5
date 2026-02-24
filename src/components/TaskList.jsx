import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { deleteTask, toggleStatus } from "../features/tasks/taskSlice";

function TaskList() {
  const tasks = useSelector((state) => state.tasks.taskArray);
  const dispatch = useDispatch();

  return (
    <div>
      {tasks.map((task, index) => (
        <div key={index} style={{ margin: "10px 0" }}>
          <span
            style={{
              textDecoration: task.status === "done" ? "line-through" : "none",
              marginRight: "10px",
            }}
          >
            {task.title} ({task.status})
          </span>

          <button onClick={() => dispatch(toggleStatus(index))}>
            Toggle
          </button>

          <button onClick={() => dispatch(deleteTask(index))}>
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default TaskList;