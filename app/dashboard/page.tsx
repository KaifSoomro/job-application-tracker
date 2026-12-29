import KanbanBoard from "@/components/Kanban-Board";
import connectDB from "@/lib/db";
import getUser from "@/lib/getUser";
import { Board } from "@/models";
import { redirect } from "next/navigation";

export const instant = false;

export default async function Dashboard() {
  const user = await getUser();

  if(!user){
    redirect("/sign-in");
  }

  await connectDB();

  const board = await Board.findOne({
    userId: user._id,
    name: "Job Hunt",
  }).populate({
    path: "columns",
    populate: {
      path: "jobApplications",
    },
  });

  console.log(board);

  return (
    <div className="min-h-screen bg-white">
      <div className="container mx-auto  p-6">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-black">{board.name}</h1>
          <p className="text-gray-600">Track your job applications</p>
        </div>
        <KanbanBoard
          board={JSON.parse(JSON.stringify(board))}
          userId={user._id.toString()}
        />
      </div>
    </div>
  );
}
