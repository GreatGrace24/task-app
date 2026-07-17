import { useEffect, useState } from "react";
import API from "../api/axios";


function useTasks() {

  const [tasks, setTasks] = useState([]);

  // GET all tasks
  useEffect(() => {

    async function fetchTasks() {
      try {

        const response = await API.get("/tasks");

        setTasks(response.data);

      } catch (error) {

        console.log(error.message);

      }
    }

    fetchTasks();

  }, []);


  // ADD TASK
  async function addTask(newTask) {

    try {

      const response = await API.post("/tasks", newTask);

      setTasks((prevTasks) => [
        ...prevTasks,
        response.data
      ]);

    } catch (error) {

      console.log(error.message);

    }

  }


  // UPDATE TASK
  async function updateTask(_id, updatedData) {

    try {

      const response = await API.put(
        `/tasks/${_id}`,
        updatedData
      );

      setTasks((prevTasks) =>
        prevTasks.map((task) =>
          task._id === _id
            ? response.data
            : task
        )
      );

    } catch (error) {

      console.log(error.message);

    }

  }


  // DELETE TASK
  async function deleteTask(_id) {

    try {

      await API.delete(`/tasks/${_id}`);

      setTasks((prevTasks) =>
        prevTasks.filter(
          (task) => task._id !== _id
        )
      );

    } catch (error) {

      console.log(error.message);

    }

  }


  // START TASK
  function handleStart(_id) {

    updateTask(_id, {
      status: "In Progress"
    });

  }


  // COMPLETE TASK
  function handleComplete(_id) {

    updateTask(_id, {
      status: "Completed"
    });

  }


  return {
    tasks,
    addTask,
    updateTask,
    deleteTask,
    handleStart,
    handleComplete
  };

}


export default useTasks;