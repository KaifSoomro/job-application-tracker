import KanbanBoard from "@/components/Kanban-Board";
import LoadingScreen from "@/components/LoadingScreen";
import connectDB from "@/lib/db";
import getUser from "@/lib/getUser";
import { Board } from "@/models";
import { redirect } from "next/navigation";
import { Suspense } from "react";

export const instant = false;

async function getBoard(userId: string) {
  "use cache";

  await connectDB();

  const boardDoc = await Board.findOne({
    userId: userId,
    name: "Job Hunt",
  }).populate({
    path: "columns",
    populate: {
      path: "jobApplications",
    },
  });

  if(!boardDoc) return null;

  const board = JSON.parse(JSON.stringify(boardDoc));

  return board;
}

async function DashBoardPage() {
  const user = await getUser();
  const board = await getBoard(user?._id);

  if (!user) {
    redirect("/sign-in");
  }

  console.log(board);

  return (
    <div className="min-h-screen bg-white">
      <div className="container mx-auto  p-6">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-black">{board.name}</h1>
          <p className="text-gray-600">Track your job applications</p>
        </div>
        <KanbanBoard board={board} userId={user._id.toString()} />
      </div>
    </div>
  );
}

export default async function Dashboard() {
  return (
    <Suspense fallback={<LoadingScreen />}>
      <DashBoardPage />
    </Suspense>
  );
}
