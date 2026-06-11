import { Button, Input, toast } from "@heroui/react";
import EmojiPicker from "emoji-picker-react";
import { arrayUnion, doc, getDoc, onSnapshot, updateDoc } from "firebase/firestore";
import { CircleUserRound, Info, Mic, Phone, Smile, Video } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { db } from "../../lib/firebase";
import { useChatstore } from "../../lib/Chatstore";
import { useUserstore } from "../../lib/userStore";

export default function Chat() {
  const [chat, setChat] = useState(null);
  const [open, setOpen] = useState(false);
  const [text, setText] = useState("");
  const endRef = useRef(null);
  const { chatId, user , isCurrentUserblocked , isReceiverBlocked } = useChatstore();
  const { currentUser } = useUserstore();

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chat]);

  useEffect(() => {
    if (!chatId) return;

    const unSub = onSnapshot(doc(db, "chats", chatId), (res) => {
      setChat(res.data());
    });

    return () => unSub();
  }, [chatId]);

  function handleEmoji(e) {
    setText((prev) => prev + e.emoji);
    setOpen(false);
  }

  const handleSend = async () => {
    if (text === "") return;

    try {
      await updateDoc(doc(db, "chats", chatId), {
        messages: arrayUnion({
          senderId: currentUser.id,
          text,
          createdAt: new Date(),
        }),
      });

      const userIDS = [currentUser.id, user.id];

      userIDS.forEach(async (id) => {
        const userChatsref = doc(db, "userChats", id);
        const userChatsSnapshot = await getDoc(userChatsref);

        if (userChatsSnapshot.exists()) {
          const userChatsdata = userChatsSnapshot.data();
          const updatedChats = [...userChatsdata.chats];

          const chatIndex = updatedChats.findIndex((c) => c.chatId === chatId);

          updatedChats[chatIndex].lastMessage = text;
          updatedChats[chatIndex].isSeen = id === currentUser.id ? true : false;
          updatedChats[chatIndex].updatedAt = Date.now();

          await updateDoc(userChatsref, { chats: updatedChats });
        }
      });

      setText("");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="flex-2 flex flex-col border-x border-solid border-[rgba(255,255,255,0.125)]">
      {/* Info Of Contact */}
      <div className="flex items-center gap-4 p-4 border-b-2 border-solid border-[rgba(255,255,255,0.125)]">
        <CircleUserRound className="w-8 h-8" />
        <div>
          <span>{user?.username}</span>
          <p className="text-gray-400 text-sm">{user?.email}</p>
        </div>
        <div className="flex items-center gap-4 ml-auto">
          <Phone />
          <Video />
          <Info />
        </div>
      </div>

      {/* Chatting Area */}
      <div className="p-4 flex-1 overflow-scroll flex flex-col gap-4 scrollbar scrollbar-thumb-gray-700 scrollbar-track-transparent">
        {chat?.messages?.map((message) => {
          const isOwn = message.senderId === currentUser.id;

          return (
            <div key={message?.createdAt}>
              {isOwn ? (
                <div className="flex flex-col items-end ml-auto max-w-[70%] mb-2">
                  {message.img && (
                    <img src={message.img} alt="sent" className="rounded-2xl w-full object-cover mb-1" />
                  )}
                  <div className="bg-blue-500 p-3.5 rounded-2xl">
                    <p className="text-white text-sm">{message.text}</p>
                  </div>
                </div>
              ) : (
                <div className="flex items-start gap-3 max-w-[70%] mb-2">
                  <CircleUserRound className="w-8 h-8 shrink-0" />
                  <div className="flex flex-col">
                    {message.img && (
                      <img src={message.img} alt="received" className="rounded-2xl w-full object-cover mb-1" />
                    )}
                    <div className="bg-[rgba(17,25,40,0.7)] p-3.5 rounded-2xl">
                      <p className="text-white text-sm">{message.text}</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
        <div ref={endRef}></div>
      </div>

      {/* Input Area */}
      <div className="flex justify-between items-center gap-2 p-4 border-t border-[rgba(255,255,255,0.125)]">
        <div className="flex items-center gap-4">
          <Phone className="cursor-pointer" />
          <Video className="cursor-pointer" />
          <Mic className="cursor-pointer" />
        </div>
        <Input
          onChange={(e) => setText(e.target.value)}
          isDisabled={isCurrentUserblocked || isReceiverBlocked}  
          value={text}
          type="text"
          className= "flex-1 p-3.5 rounded-2xl focus:ring-0 focus:outline-none border-none bg-[rgba(17,25,40,0.5)] text-white"
          placeholder= { (isCurrentUserblocked) ? toast.warning("you cant send message") : "type a message" }
        />
        <div className="relative">
          <Smile className="cursor-pointer" onClick={() => setOpen((prev) => !prev)} />
          <div className="absolute -bottom-11 left-0">
            <EmojiPicker open={open} onEmojiClick={handleEmoji} />
          </div>
        </div>
        <Button isDisabled={isCurrentUserblocked || isReceiverBlocked} className="cursor-pointer" onClick={handleSend}>
          {isCurrentUserblocked ? toast.warning("you cant send message") : "send" }
        </Button>
      </div>
    </div>
  );
}