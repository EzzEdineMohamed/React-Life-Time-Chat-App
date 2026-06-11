import { create } from "zustand";
import { doc, getDoc } from "firebase/firestore";
import { db } from "./firebase";

export const useUserstore = create((set) => ({
  // current user state is null if we have not user and true if we have user
  currentUser: null,
  // isLoading state is true when we are fetching user data and false when we have user data or we have not user
  isLoading: true,
  // fetchUserInfo function is used to fetch user data from firebase and set currentUser state and isLoading state
  fetchUserinfo: async (uid) => {
    if (!uid) return set({ currentUser: null, isLoading: false });
    try {
      const docRef = doc(db, "users", uid);
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        set({ currentUser: docSnap.data(), isLoading: false });
      } else {
        set({ currentUser: null, isLoading: false });
      }
    } catch (error) {
      console.log(error);
      set({ currentUser: null, isLoading: false });
    }
  },
}));
