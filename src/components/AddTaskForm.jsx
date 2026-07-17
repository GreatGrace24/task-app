import { useState } from "react";

function AddTaskForm({ addTask, closeForm }){

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Work");
  const [priority, setPriority] = useState("Medium");
  const [dueDate, setDueDate] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
if (!title || !category) {
      alert("Please fill in all fields");
      return;
    }
    const newTask = {
      id: Date.now(),
      title,
      category,
      priority,
      dueDate,
      status: "Pending",
    };

    addTask(newTask);
    closeForm();

    setTitle("");
    setCategory("Work");
    setPriority("Medium");
    setDueDate("");
  }

return (
  <div
    className="
      bg-white
      rounded-2xl
      shadow-2xl
      p-8
      w-full
      max-w-md
    "
  >
    <h2 className="text-2xl font-bold text-gray-800 mb-6">
  Add New Task
</h2>

<label className="block text-sm font-medium text-gray-600 mb-2">
  Task Title
</label>
      <input
  className="
    w-full
    border
    border-gray-300
    rounded-lg
    p-2
    mb-5
    focus:outline-none
    focus:ring-2
    focus:ring-blue-500
  "
  placeholder=" Enter Task title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
<label className="block text-sm font-medium text-gray-600 mb-2">
  Task Category
</label>
      <select
  className="
    w-full
    border
    border-gray-300
    rounded-lg
    p-2
    mb-5
    focus:outline-none
    focus:ring-2
    focus:ring-blue-500
  "
  value={category}
  onChange={(e) => setCategory(e.target.value)}
>
  <option value="Work">💼 Work</option>
  <option value="Personal">🏠 Personal</option>
  <option value="School">📚 School</option>
  <option value="Shopping">🛒 Shopping</option>
  <option value="Health">❤️ Health</option>
  <option value="Other">📌 Other</option>
</select>
      <label className="block text-sm font-medium text-gray-600 mb-2">
  Priority
</label>

<select
  className="
    w-full
    border
    border-gray-300
    rounded-lg
    p-2
    mb-5
    focus:outline-none
    focus:ring-2
    focus:ring-blue-500
  "
  value={priority}
  onChange={(e) => setPriority(e.target.value)}
>
  <option value="High">🔴 High</option>
  <option value="Medium">🟡 Medium</option>
  <option value="Low">🟢 Low</option>
</select>

<label className="block text-sm font-medium text-gray-600 mb-2">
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
    mb-5
    focus:outline-none
    focus:ring-2
    focus:ring-blue-500
  "
  value={dueDate}
  onChange={(e) => setDueDate(e.target.value)}
/>
<div className="flex justify-end  m-4">
 <button className="flex p-2 mr-4 justify-items-end rounded-2xl bg-red-200 ml-2" onClick={handleSubmit}>
        Add Task
      </button>
      <button
  type="button"
  className="
    px-5
    py-2
    rounded-full
    bg-gray-300
    hover:bg-gray-400
    transition
  "
  onClick={closeForm}
>
  Cancel
</button>

</div>
     
    </div>
  );
}

export default AddTaskForm;