import { ChevronUp, ChevronDown, Download } from "lucide-react";
import { Button, toast } from "@heroui/react";
import { auth, db } from "../../lib/firebase";
import { useUserstore } from "../../lib/userStore";
import { useChatstore } from "../../lib/Chatstore";
import { arrayRemove, arrayUnion, doc, updateDoc } from "firebase/firestore";

export default function Details() {
  const { currentUser } = useUserstore();
  const { user, isCurrentuserBlocked, isReceiverBlocked, changeBlock } = useChatstore();

  const handleBlock = async () => {
    if (!user) return;

    const userDocref = doc(db, "users", currentUser.id);
    try {
      await updateDoc(userDocref, {
        blocked: isReceiverBlocked ? arrayRemove(user.id) : arrayUnion(user.id)
      });
      changeBlock();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="h-full flex-1 flex flex-col">
      {/* USER */}
      <div className="flex flex-col items-center justify-center gap-4 p-8 border-b border-white/10">
        <img src={user?.avatar || "/favicon.png"} className="w-17 h-17 rounded-full" />
        <div className="text-center">
          <h2 className="text-3xl font-semibold text-white">{user?.username}</h2>
        </div>
      </div>

      {/* CONTENT */}
      <div className="flex-1 overflow-y-auto px-5 py-6 scrollbar-thin scrollbar-thumb-white/20 scrollbar-track-transparent">
        
        <div className="mb-6">
          <div className="flex items-center justify-between cursor-pointer">
            <span className="text-md font-semibold text-white">Chat Settings</span>
            <div className="w-7 h-7 rounded-full bg-[#1f2937] flex items-center justify-center">
              <ChevronUp size={18} />
            </div>
          </div>
        </div>

        <div className="mb-6">
          <div className="flex items-center justify-between cursor-pointer">
            <span className="text-md font-semibold text-white">Chat Settings</span>
            <div className="w-7 h-7 rounded-full bg-[#1f2937] flex items-center justify-center">
              <ChevronUp size={18} />
            </div>
          </div>
        </div>

        <div className="mb-6">
          <div className="flex items-center justify-between cursor-pointer">
            <span className="text-md font-semibold text-white">Privacy & help</span>
            <div className="w-7 h-7 rounded-full bg-[#1f2937] flex items-center justify-center">
              <ChevronUp size={18} />
            </div>
          </div>
        </div>

        {/* SHARED PHOTOS */}
        <div className="mb-8">
          <div className="flex items-center justify-between cursor-pointer mb-5">
            <span className="text-md font-semibold text-white">Shared photos</span>
            <div className="w-7 h-7 rounded-full bg-[#1f2937] flex items-center justify-center">
              <ChevronDown size={18} />
            </div>
          </div>
          <div className="space-y-4">
            {[1, 2, 3, 4].map((item) => (
              <div key={item} className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <img src="/photo_2024_2.png" alt="" className="w-12 h-12 rounded-lg object-cover" />
                  <span className="text-white/80 text-sm">photo_2024_2.png</span>
                </div>
                <button className="w-8 h-8 rounded-full bg-[#1f2937] flex items-center justify-center hover:bg-[#374151] transition">
                  <Download size={16} />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* SHARED FILES */}
        <div className="mb-8">
          <div className="flex items-center justify-between cursor-pointer">
            <span className="text-md font-semibold text-white">Shared Files</span>
            <div className="w-7 h-7 rounded-full bg-[#1f2937] flex items-center justify-center">
              <ChevronUp size={18} />
            </div>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex justify-center gap-4 items-center">
          <Button className="w-full bg-red-500/80 hover:bg-red-500 text-white" onClick={handleBlock}>
            {isCurrentuserBlocked ? "You are Blocked!" : isReceiverBlocked ? "Unblock User" : "Block User"}
          </Button>
          <Button className="w-full bg-blue-500 hover:bg-blue-600 text-white" onClick={() => auth.signOut()}>
            Logout
          </Button>
        </div>

      </div>
    </div>
  );
}