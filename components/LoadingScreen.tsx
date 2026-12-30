import { Spinner } from "./ui/spinner";

export default function LoadingScreen() {
  return (
    <div className="w-full h-screen flex items-center justify-center">
      <Spinner className="size-8"/>
    </div>
  );
}
