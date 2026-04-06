import prisma from "@/lib/prisma";
import React from "react";
import Link from "next/link";

interface props {
  params: Promise<{ todoId: string }>;
}

const TodoPage = async ({ params }: props) => {
  const { todoId } = await params;
  const todo = await prisma.todo.findUnique({
    where: { id: Number(todoId) },
  });

  if (!todo) {
    return <div>Todoが見つかりませんでした。</div>;
  }

  return (
    <div>
      <h2>詳細ページ</h2>
      <p>{todo.title}</p>
      <Link href="/" className="text-blue-500 hover:text-blue-700">
        戻る
      </Link>
    </div>
  );
};

export default TodoPage;
