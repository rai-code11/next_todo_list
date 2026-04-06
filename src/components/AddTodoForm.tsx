import { createTask } from "@/app/actions";
import React from "react";

const AddTodoForm = () => {
  return (
    <div>
      <div>
        <p className="text-center text-4xl font-bold my-4">Todo List</p>
      </div>
      <form action={createTask} className="flex flex-wrap gap-4">
        <input
          type="text"
          placeholder="タスク名を入力してください"
          name="inputTodoTitle"
        />
        <div>
          <button type="submit">追加</button>
        </div>
      </form>
    </div>
  );
};

export default AddTodoForm;
