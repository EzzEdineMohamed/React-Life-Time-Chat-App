import { Button, Input } from "@heroui/react";
import { CircleMinus, CirclePlus, CircleUserRound, Search } from "lucide-react";
import React, { useEffect, useState } from "react";
import AddUser from "./addUser/addUser";
import { doc, getDoc, onSnapshot } from "firebase/firestore";
import { db } from "../../../lib/firebase";
import { useUserstore } from "../../../lib/userStore";
import { useChatstore } from "../../../lib/Chatstore";

export default function ChatList() {
  const [addMode, setaddMode] = useState(false);
  const [chats, setChats] = useState([]);
  const { currentUser } = useUserstore();
  const [input, setInput] = useState("");
  const { changeChat , chatId } = useChatstore();

  useEffect(() => {
    if (!currentUser?.id) return;

    const unSub = onSnapshot(doc(db, "userChats", currentUser.id), async (response) => {
      const items = response.data().chats;

      const promises = items.map(async (item) => {
        const userDocref = doc(db, "users", item.receiverId);
        const userDocsnap = await getDoc(userDocref);
        const user = userDocsnap.data();
        return { ...item, user };
      });

      const chatData = await Promise.all(promises);
      setChats(chatData.sort((a, b) => b.updatedAt - a.updatedAt));
    });

    return () => {
      unSub();
    };
  }, [currentUser?.id]);

  const handleChat = async (chat) => {
    changeChat(chat.chatId , chat.user);
  }

  const filteredChats = chats.filter( c => c.user.username.toLowerCase().includes(input.toLowerCase()))

  return (
    <div className="flex-1 overflow-y-scroll scrollbar scrollbar-thumb-gray-700 scrollbar-track-transparent">
      <div className="flex items-center gap-4 px-1.5">
        <div className="flex items-center justify-center gap-3 p-3 flex-1 rounded-md">
          <Search className="w-7.5 h-7.5" />
          <Input
            onChange={(e) => setInput(e.target.value)}
            aria-label="Name"
            className="w-full h-7.5 border bg-[rgba(17,25,40,0.5)] border-none text-white focus:ring-0 focus:outline-none focus:border-none"
            placeholder="Enter your name"
          />
        </div>
        <Button variant="light" onClick={() => setaddMode((prev) => !prev)}>
          {addMode ? (
            <CircleMinus className="cursor-pointer bg-[rgba(17,25,40,0.5)] w-7.5 h-7.5 rounded-md p-1" />
          ) : (
            <CirclePlus className="cursor-pointer bg-[rgba(17,25,40,0.5)] w-7.5 h-7.5 rounded-md p-1" />
          )}
        </Button>
      </div>

      <div className="p-4">
        {filteredChats.map((chat) => (
          <div key={chat.chatId} onClick={() => changeChat(chat.chatId, chat.user)} className="flex items-center gap-4 p-4 cursor-pointer border-b border-solid border-[rgba(255,255,255,0.125)]">
            <img
              src={chat.user?.avatar || "../../../../../public/favicon.png"}
              alt={chat.user?.username}
              className="w-10 h-10 rounded-full"
            />
            <div>
              <span>{chat.user?.username}</span>
              <p>{chat.lastMessage || "No messages yet"}</p>
            </div>
          </div>
        ))}
      </div>

      {addMode && <AddUser />}
    </div>
  );
}