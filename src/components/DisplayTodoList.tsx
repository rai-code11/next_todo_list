import prisma from "@/lib/prisma";
import React from "react";
import TodoItems from "./TodoItems";

type Todo = {
  id: number;
  title: string;
  isCompleted: boolean;
};

const DisplayTodoList = async () => {
  const todos = await prisma.todo.findMany({
    orderBy: {
      createdAt: "asc",
    },
  });

  return (
    <div>
      <ul>
        {todos.map((todo: Todo) => (
          <TodoItems key={todo.id} todo={todo} />
        ))}
      </ul>
    </div>
  );
};

export default DisplayTodoList;
