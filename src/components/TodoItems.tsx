"use client";
import { deleteTask, updateChecked, updateTask } from "@/app/actions";
import React, { useState } from "react";
import Link from "next/link";

const TodoItems = ({ todo }) => {
  const [isEditing, setIsEditing] = useState(false);

  const handleUpdate = async (formData: FormData) => {
    await updateTask(formData);
    console.log("すべてのデータ:", Array.from(formData.entries()));
    setIsEditing(false);
  };

  const handleUpdateChecked = async () => {
    await updateChecked(todo.id, todo.isCompleted);
  };

  return (
    <li className="flex flex-row gap-x-4">
      {isEditing ? (
        <form action={handleUpdate}>
          <input type="hidden" name="clickedTaskId" value={todo.id} />
          <input name="inputTaskTitle" defaultValue={todo.title} />
          <button type="submit">保存</button>
          <button onClick={() => setIsEditing(false)}>キャンセル</button>
        </form>
      ) : (
        <div className="flex flex-row gap-x-4">
          <input
            type="checkbox"
            checked={todo.isCompleted}
            onChange={handleUpdateChecked}
          />
          <span>{todo.title}</span>
          <button onClick={() => setIsEditing(true)}>編集</button>
          <Link
            href={`/todos/${todo.id}`}
            className="text-blue-500 hover:text-blue-700"
          >
            詳細
          </Link>
          <form action={deleteTask}>
            <input type="hidden" name="deleteTargetId" value={todo.id} />

            <button type="submit" className="text-red-500 opacity-50">
              削除
            </button>
          </form>
        </div>
      )}
    </li>
  );
};

export default TodoItems;
