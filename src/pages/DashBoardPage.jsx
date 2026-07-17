import Navbar from "../components/Navbar";
import { useState} from "react";
import TaskList from "../components/TaskList";
import useTasks from "../hooks/useTasks";
import AddTaskForm from "../components/AddTaskForm";
import StatCard from "../components/StatCard";
import { CheckCircle, Clock, ListTodo, PlayCircle, Search } from "lucide-react";




 
function DashBoardPage(){

  const [showForm, setShowForm] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
const [filterStatus, setFilterStatus] = useState("All");
const [sortBy, setSortBy] = useState("Newest");
  const { tasks, handleStart, handleComplete, addTask, deleteTask, updateTask } = useTasks();
  const filteredTasks = tasks.filter((task) => {

  const matchesSearch =
    task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    task.category.toLowerCase().includes(searchTerm.toLowerCase());


  const matchesFilter =
    filterStatus === "All" ||
    task.status === filterStatus;


  return matchesSearch && matchesFilter;

});
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((task) => task.status === "Completed").length;
  const inProgressTasks = tasks.filter(
  (task) => task.status === "In Progress"
).length;
  const pendingTasks = tasks.filter(
  task => task.status === "Pending"
).length;

const sortedTasks = [...filteredTasks];

if (sortBy === "Newest") {
  sortedTasks.sort((a, b) => b.id - a.id);
}

if (sortBy === "Oldest") {
  sortedTasks.sort((a, b) => a.id - b.id);
}



    return (
  <div className="min-h-screen bg-gray-100 p-6">

<Navbar />



  <div className="mb-8">
    <h1 className="text-3xl font-bold text-gray-800">
      Welcome back 👋
    </h1>

    <p className="text-gray-500 mt-2">
      Manage your tasks and stay productive.
    </p>
  </div>

  {/* Stats Cards */}
    <div className="max-w-6xl mx-auto">

 
  <div
  className="
    grid
    grid-cols-1
    sm:grid-cols-2
    lg:grid-cols-4
    gap-6
    mb-8
  "
>

  <StatCard 
    title="Total Tasks"
    value={totalTasks}
    color="blue"
    icon={ListTodo}
  />

 <StatCard
  title="Completed"
  value={completedTasks}
  color="green"
  icon={CheckCircle}
/>

  <StatCard 
    title="Pending"
    value={pendingTasks}
    color="yellow"
    icon={Clock}
  />

  <StatCard 
    title="In Progress"
    value={inProgressTasks}
    color="purple"
    icon={PlayCircle}
  />  
  </div>
  

</div>

{/* Add Task Button */}
<div className="flex justify-end">
        <button
  className="
    bg-blue-600
    text-white
    px-5
    py-2
    mb-4
    rounded-full
    hover:bg-blue-700
    transition
  "
  onClick={() => setShowForm(true)}
>
  + New Task
</button>
</div>

 {/* Modal */} 
{showForm && (
  <div
    className="
      fixed
      inset-0
      bg-black/50
      flex
      items-center
      justify-center
      z-50
    "
  >
    <AddTaskForm
      addTask={addTask}
      closeForm={() => setShowForm(false)}
    />
  </div>
)}

{/* Tasks */}
<div className="mb-6">

<div className="mb-8 flex gap-4 items-center">

  {/* Search box */}
  <div className="relative flex-1">

    <Search
      className="
        absolute
        left-3
        top-1/2
        -translate-y-1/2
        text-gray-400
        w-5
        h-5
      "
    />

    <input
      className="
        w-full
        border
        border-gray-300
        rounded-xl
        p-3
        pl-10
        focus:outline-none
        focus:ring-2
        focus:ring-blue-400
      "
      placeholder="Search tasks..."
      value={searchTerm}
      onChange={(e) => setSearchTerm(e.target.value)}
    />

  </div>


  {/* Sort dropdown */}
  <select
    className="
      border
      border-gray-300
      rounded-xl
      p-3
      bg-white
    "
    value={sortBy}
    onChange={(e) => setSortBy(e.target.value)}
  >
    <option>Newest</option>
    <option>Oldest</option>
  </select>


  

</div>
<div className="flex gap-3 mb-8 flex-wrap">

  {["All", "Pending", "In Progress", "Completed"].map((status) => (

    <button
      key={status}
      onClick={() => setFilterStatus(status)}
      className={`
        px-4
        py-2
        rounded-full
        transition
        ${
          filterStatus === status
            ? "bg-blue-600 text-white"
            : "bg-gray-200 text-gray-700 hover:bg-gray-300"
        }
      `}
    >
      {status}
    </button>

  ))}

</div>

</div>
           <TaskList
  tasks={sortedTasks}

           onComplete={handleComplete}
           onDelete={deleteTask}
              onStart={handleStart}
              onUpdate={updateTask}
           />
           


            
        </div>

     
    );
}

export default DashBoardPage;