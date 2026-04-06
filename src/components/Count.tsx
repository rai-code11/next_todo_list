import prisma from "@/lib/prisma";
import React from "react";

const Count = async () => {
  const todoCount = await prisma.todo.count();
  const todoCompletedCount = await prisma.todo.count({
    where: {
      isCompleted: true,
    },
  });
  const todoIncompletedCount = todoCount - todoCompletedCount;

  return (
    <div>{`タスク数：${todoCount} 完了：${todoCompletedCount} 未完了：${todoIncompletedCount}`}</div>
  );
};

export default Count;
