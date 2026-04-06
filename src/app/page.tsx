import AddTodoForm from "@/components/AddTodoForm";
import Count from "@/components/Count";
import DisplayTodoList from "@/components/DisplayTodoList";
import React from "react";

export const dynamic = "force-dynamic";

const page = () => {
  return (
    <div className="flex justify-center items-center mt-5">
      <div className="border-gray-200 border-8 p-4">
        <AddTodoForm></AddTodoForm>
        <Count></Count>
        <DisplayTodoList></DisplayTodoList>
      </div>
    </div>
  );
};

export default page;
