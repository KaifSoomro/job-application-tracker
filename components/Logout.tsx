"use client";

import { DropdownMenuItem } from "./ui/dropdown-menu";
import { useRouter } from "next/navigation";

export default function Logout() {
  const router = useRouter();

  async function signOut() {
    const response = await fetch("/api/auth/sign-out", {
      method: "POST",
    });

    if (response.ok) {
      router.push("/");
      router.refresh();
    }
  }
  return <DropdownMenuItem onClick={signOut}>Log Out</DropdownMenuItem>;
}
