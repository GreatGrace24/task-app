import { useState, useEffect } from "react";



function useTasks() {

   
  const [tasks, setTasks] = useState(() => {

    const savedTasks = localStorage.getItem("tasks");

    return savedTasks ? JSON.parse(savedTasks) : [];

  });


  useEffect(() => {

    localStorage.setItem(
      "tasks",
      JSON.stringify(tasks)
    );

  }, [tasks]);

      
      function handleComplete(id){
        const updatedTasks = tasks.map((tasks) =>{
          if (tasks.id === id) {
            return{ 
              ...tasks,
              status: "Completed",
            };
          }
          return tasks;
        });
        setTasks(updatedTasks);
      };

      function updateTask(id, updatedData) {

  const updatedTasks = tasks.map((task) => {

    if (task.id === id) {
      return {
        ...task,
        ...updatedData,
      };
    }

    return task;
  });

  setTasks(updatedTasks);
};
      function handleStart(id) {
  const updatedTasks = tasks.map((task) => {
    if (task.id === id) {
      return {
        ...task,
        status: "In Progress",
      };
    }

    return task;
  });

  setTasks(updatedTasks);
};
function deleteTask(id) {

  const confirmDelete = window.confirm("Are you sure you want to delete this task?");
  if (!confirmDelete) {
    return; // Exit the function if the user cancels the deletion
  };
  const updatedTasks = tasks.filter((task) => {
    return task.id !== id;
  });

  setTasks(updatedTasks);
};
      function addTask(newTask){
        setTasks((prevTasks) => [...prevTasks, newTask]);
      }

      return{
        tasks,
        handleStart,
        handleComplete,
        addTask,
        updateTask,
        deleteTask,
      };

      
}

export default useTasks;