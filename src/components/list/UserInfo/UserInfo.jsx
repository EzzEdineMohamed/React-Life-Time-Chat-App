import { CircleUserRound, Ellipsis, UserRoundPen, Video } from "lucide-react";
import React from "react";
import { useUserstore } from "../../../lib/userStore";
import { toast } from "@heroui/react";

export default function UserInfo() {
  const { currentUser } = useUserstore();

  const handleShowToast = () => {
    toast.custom((t) => (
      <div className="flex items-center gap-3 bg-[rgba(17,25,40,0.95)] border border-white/10 rounded-xl px-4 py-3">
        <img
          src={currentUser?.avatar || "/favicon.png"}
          alt="avatar"
          className="w-10 h-10 rounded-full object-cover"
        />
        <span className="text-white font-medium">{currentUser?.username}</span>
      </div>
    ));
  };

  return (
    <div className="flex justify-between items-center gap-4 p-4">
      <div
        className="flex justify-between items-center gap-4 cursor-pointer"
        onClick={handleShowToast}
      >
        <div className="w-10 h-10 rounded-full overflow-hidden flex items-center justify-center">
          <img
            src={currentUser?.avatar || "/favicon.png"}
            alt="avatar"
            className="w-full h-full object-cover"
          />
        </div>
        <h2>{currentUser?.username}</h2>
      </div>
      <div className="flex justify-center items-center gap-4">
        <Ellipsis className="cursor-pointer" />
        <Video className="cursor-pointer" />
        <UserRoundPen className="cursor-pointer" />
      </div>
    </div>
  );
}