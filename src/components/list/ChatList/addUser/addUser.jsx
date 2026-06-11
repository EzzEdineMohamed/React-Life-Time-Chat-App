import { Button, Input, toast } from "@heroui/react";
import { collection, getDocs, query as firestoreQuery, where, doc, setDoc, serverTimestamp, updateDoc, arrayUnion } from 'firebase/firestore';
import React, { useState } from "react";
import { db } from "../../../../lib/firebase";
import { useUserstore } from "../../../../lib/userStore";

export default function AddUser() {
  const [user, setUsers] = useState(null);
  const { currentUser } = useUserstore();

  const handleSearch = async (e) => {
    e.preventDefault();

    const formData = new FormData(e.target);
    const userName = formData.get("username");

    try {
      const userRef = collection(db, "users");
      const q = firestoreQuery(userRef, where("username", "==", userName));
      const querySnapshot = await getDocs(q);

      if (!querySnapshot.empty) {
        setUsers(querySnapshot.docs[0].data());
      } else {
        toast.error("User not found");
      }
    } catch (error) {
      console.log(error);
      toast.error("Something went wrong");
    }
  };

  const handleAdd = async () => {
    const chatRef = collection(db, "chats");
    const userChatref = collection(db, "userChats");

    try {
      const newChatRef = doc(chatRef);
      await setDoc(newChatRef, { createdAt: serverTimestamp(), messages: [] });

      await updateDoc(doc(userChatref, user.id), {
        chats: arrayUnion({
          chatId: newChatRef.id,
          lastMessage: "",
          receiverId: currentUser.id,
          updatedAt: Date.now(),
        }),
      });

      await updateDoc(doc(userChatref, currentUser.id), {
        chats: arrayUnion({
          chatId: newChatRef.id,
          lastMessage: "",
          receiverId: user.id,
          updatedAt: Date.now(),
        }),
      });

      toast.success("User added successfully!");
    } catch (error) {
      console.log(error);
      toast.error("Something went wrong");
    }
  };

  return (
    <div className="p-7.5 bg-[rgba(17,25,40,0.67)] rounded-md absolute inset-0 m-auto w-max h-max">
      <span className="block py-5 text-center text-lg font-semibold">
        add user
      </span>

      <form className="flex items-center gap-4 mb-4" onSubmit={handleSearch}>
        <Input
          className="bg-[rgba(17,25,40,0.5)] focus:ring-0 focus:outline-none focus:border-none text-white"
          type="text"
          placeholder="username"
          name="username"
        />
        <Button className="cursor-pointer" variant="solid">
          Search
        </Button>
      </form>

      <div>
        {user && (
          <div className="flex items-center justify-between gap-4 p-4 cursor-pointer">
            <div className="flex justify-center items-center gap-4">
              <img
                src={user.avatar || "../../../../../public/favicon.png"}
                alt={user.username}
                className="w-8 h-8"
              />
              <span>{user.username}</span>
            </div>
            <Button onClick={handleAdd}>Add</Button>
          </div>
        )}
      </div>
    </div>
  );
}