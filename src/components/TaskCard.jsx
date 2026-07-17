import { useState } from "react";
import PriorityBadge from "./PriorityBadge";

function TaskCard({
  title,
  category,
  priority,
  dueDate,
  status,
  _id,
  onComplete,
  onDelete,
  onStart,
  onUpdate
}) {

  const [isEditing, setIsEditing] = useState(false);

  const [editedTitle, setEditedTitle] = useState(title);
  const [editedCategory, setEditedCategory] = useState(category);
const [editedPriority, setEditedPriority] = useState(priority);
const [editedDueDate, setEditedDueDate] = useState(dueDate || "");


  const statusStyles = {
  Pending: "bg-yellow-100 text-yellow-700",
  "In Progress": "bg-blue-100 text-blue-700",
  Completed: "bg-green-100 text-green-700",
};
const isOverdue =
  dueDate &&
  new Date(dueDate) < new Date() &&
  status !== "Completed";
  return (
    <div
      className="
        bg-white
        rounded-2xl
        shadow-md
        p-6
        mb-4
        transition-all
        duration-300
        hover:shadow-lg
      "
    >

      {isEditing ? (

        <div>

          <input
            className="border p-2 rounded-lg mr-3"
            value={editedTitle}
            onChange={(e) => setEditedTitle(e.target.value)}
          />

          <input
            className="border p-2 rounded-lg mr-3"
            value={editedCategory}
            onChange={(e) => setEditedCategory(e.target.value)}
          />
        <label className="block text-sm font-medium text-gray-600 mt-4 mb-2">
  Priority
</label>

<select
  className="
    w-full
    border
    border-gray-300
    rounded-lg
    p-2
    mb-4
  "
  value={editedPriority}
  onChange={(e) => setEditedPriority(e.target.value)}
>
  <option value="High">🔴 High</option>
  <option value="Medium">🟡 Medium</option>
  <option value="Low">🟢 Low</option>
</select>
<label className="block text-sm font-medium text-gray-600 mt-4 mb-2">
  Due Date
</label>

<input
  type="date"
  className="
    w-full
    border
    border-gray-300
    rounded-lg
    p-2
    mb-4
  "
  value={editedDueDate}
  onChange={(e) => setEditedDueDate(e.target.value)}
/>
          <button
            className="
              bg-green-600
              text-white
              px-5
              py-2
              rounded-full
              mr-2
            "
            onClick={() => {
              onUpdate(_id, {
                title: editedTitle,
                category: editedCategory,
                 priority: editedPriority,
  dueDate: editedDueDate,
              });

              setIsEditing(false);
            }}
          >
            Save
          </button>

          <button
            className="
              bg-gray-500
              text-white
              px-5
              py-2
              rounded-full
            "
          onClick={() => {
  onUpdate(_id, {
    title: editedTitle,
    category: editedCategory,
    priority: editedPriority,
    dueDate: editedDueDate,
  });

  setIsEditing(false);
}}
          >
            Cancel
          </button>

        </div>

      ) : (

        <div>

          <h3 className="text-xl font-bold text-gray-800">
            {title}
          </h3>
<p className="text-sm text-gray-500 mt-2">
  Category: {category}
</p>
          <div className="flex items-center gap-2 mt-3">
  <span className="text-sm text-gray-500">
    Priority:
  </span>

  <PriorityBadge priority={priority} />
</div>
<div className="mt-3">

  {isOverdue ? (

    <span
      className="
        inline-flex
        items-center
        gap-2
        bg-red-100
        text-red-700
        px-3
        py-1
        rounded-full
        text-sm
        font-medium
      "
    >
      ⚠️ Overdue
    </span>

  ) : (

    <span className="text-sm text-gray-500">
      📅 Due: {dueDate || "No due date"}
    </span>

  )}

</div>
          {/* Status badge */}
     <div
  className={`
    inline-flex
    items-center
    gap-3
    mt-3
    px-3
    py-1
    rounded-full
    text-sm
    font-medium
    ${statusStyles[status]}
  `}
>
  <span className="w-4 h-4 rounded-full bg-current"></span>
  <span>{status}</span>
</div>
          <div className="flex gap-3 mt-5">

            {status === "Pending" && (
              <button
                className="
                  bg-blue-600
                  text-white
                  px-5
                  py-2
                  rounded-full
                "
                onClick={() => onStart(_id)}
              >
                Start Task
              </button>
            )}


            {status === "In Progress" && (
              <button
                className="
                  bg-green-600
                  text-white
                  px-5
                  py-2
                  rounded-full
                "
                onClick={() => onComplete(_id)}
              >
                Complete
              </button>
            )}


            {status === "Completed" && (
              <span
                className="
                  bg-green-100
                  text-green-700
                  px-4
                  py-2
                  rounded-full
                  font-medium
                "
              >
                Completed ✅
              </span>
            )}


            <button
              className="
                bg-cyan-600
                text-white
                px-5
                py-2
                rounded-full
              "
              onClick={() => setIsEditing(true)}
            >
              Edit
            </button>


            <button
              className="
                bg-red-600
                text-white
                px-5
                py-2
                rounded-full
              "
              onClick={() => onDelete(_id)}
            >
              Delete
            </button>

          </div>

        </div>

      )}

    </div>
  );
}

export default TaskCard;