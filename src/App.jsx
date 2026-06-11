import { useEffect } from "react";
import Chat from "./components/chat/Chat";
import Details from "./components/detail/Detail";
import List from "./components/list/List";
import Login from "./components/login/login";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "./lib/firebase";
import { useUserstore } from "./lib/userStore";
import { Spinner } from "@heroui/react";
import { useChatstore } from "./lib/Chatstore";

export default function App() {
  const { currentUser, isLoading, fetchUserinfo } = useUserstore();
  const { chatId , changeChat } = useChatstore();
  console.log(chatId);
  
    
  useEffect(() => {
    const unSub = onAuthStateChanged(auth , user => {
      fetchUserinfo(user?.uid);
    })

    return () => {
      unSub();
    }
    
  }, [fetchUserinfo]);

  console.log(currentUser);

  if (isLoading)
    return (
      <div className="container flex justify-center items-center gap-3 text-white bg-[rgba(17,25,40,0.75)] backdrop-blur-[19px] border-2 border-solid border-[rgba(255,255,255,0.125)]">
        <Spinner className="text-white"/> Loading...
      </div>
    );

  return (
    <div className="container flex justify-between text-white bg-[rgba(17,25,40,0.75)] backdrop-blur-[19px] border-2 border-solid border-[rgba(255,255,255,0.125)]">
      {/* if we havenot user return login page */}
      {currentUser ? (
        <>
          <List />
          {chatId && <Chat />}
          {chatId &&  <Details />}
        </>
      ) : (
        <Login />
      )}
    </div>
  );
}
