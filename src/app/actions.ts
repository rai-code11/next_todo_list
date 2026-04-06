"use server";
import prisma from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export const createTask = async (formData: FormData) => {
  const inputTodoTitle = formData.get("inputTodoTitle");

  if (inputTodoTitle === "" || typeof inputTodoTitle !== "string") {
    return;
  }

  await prisma.todo.create({
    data: {
      title: inputTodoTitle,
    },
  });
  revalidatePath("/");
};

export const updateTask = async (formData: FormData) => {
  const clickedTaskId = formData.get("clickedTaskId");
  const inputEditTitle = formData.get("inputTaskTitle");
  await prisma.todo.update({
    where: { id: Number(clickedTaskId) },
    data: { title: inputEditTitle },
  });
  revalidatePath("/");
};

export const deleteTask = async (formData: FormData) => {
  const clickedTaskId = formData.get("deleteTargetId");
  await prisma.todo.delete({
    where: {
      id: Number(clickedTaskId),
    },
  });
  revalidatePath("/");
};

export const updateChecked = async (
  checkTagetId: Number,
  currentStatus: boolean,
) => {
  await prisma.todo.update({
    where: { id: checkTagetId },
    data: { isCompleted: !currentStatus },
  });
  revalidatePath("/");
};
