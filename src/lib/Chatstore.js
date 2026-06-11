import { create } from "zustand";
import { useUserstore } from "./userStore";

export const useChatstore = create((set) => ({
  chatId: null,
  user: null,
  isCurrentuserBlocked: false,
  isReceiverBlocked: false,

  changeChat: (chatid, user) => {
    const currentUser = useUserstore.getState().currentUser;

    if (user.blocked.includes(currentUser.id)) {
      return set({
        chatId: chatid,
        user: user,
        isCurrentuserBlocked: true,
        isReceiverBlocked: false,
      });
    }

    else if (currentUser.blocked.includes(user.id)) {
      return set({
        chatId: chatid,
        user: user,
        isCurrentuserBlocked: false,
        isReceiverBlocked: true,
      });
    }

    else {
      return set({
        chatId: chatid,
        user: user,
        isCurrentuserBlocked: false,
        isReceiverBlocked: false,
      });
    }
  },

  changeBlock: () => {
    set((state) => ({ 
      ...state, 
      isReceiverBlocked: !state.isReceiverBlocked 
    }));
  },
}));