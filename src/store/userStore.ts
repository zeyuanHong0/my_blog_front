import { create } from "zustand";

import {
  type SignInData,
  fetchLogin,
  fetchLogout,
  fetchUserInfo,
} from "@/api/user";
import {
  setLocalStorage,
  getLocalStorage,
  removeLocalStorage,
} from "@/utils/storage";
import { User } from "#/user.types";

export type UserState = {
  isLoginExpired: boolean;
  isLoggingOut: boolean;
  userInfo: User;
  isAdmin: boolean | null;
  setLoginExpired: (expired: boolean) => void;
  setIsAdmin: (isAdmin: boolean) => void;
  userLogin: (data: SignInData) => Promise<any>;
  getUserInfo: () => Promise<any>;
  userLogout: () => Promise<string>;
  setIsLoggingOut: (isLoggingOut: boolean) => void;
  clearUser: () => void;
};

const useUserStore = create((set: any, get: () => UserState): UserState => {
  return {
    isLoginExpired: false, // 登录是否过期
    isLoggingOut: false, // 是否正在退出登录
    userInfo: JSON.parse(getLocalStorage("userInfo") || "{}"),
    isAdmin: null,
    setIsAdmin: (isAdmin: boolean) => {
      set({ isAdmin });
    },
    setIsLoggingOut: (isLoggingOut: boolean) => {
      set({ isLoggingOut });
    },
    setLoginExpired: (expired: boolean) => {
      set({ isLoginExpired: expired });
    },
    clearUser: () => {
      set({
        userInfo: {},
        isAdmin: null,
        isLoginExpired: false,
        isLoggingOut: true,
      });
      removeLocalStorage("userInfo");
    },
    userLogin: async (data: SignInData) => {
      const res: any = await fetchLogin(data);
      return res;
    },
    getUserInfo: async () => {
      const res: any = await fetchUserInfo();
      set({ userInfo: res.data.userInfo, isLoginExpired: false });
      setLocalStorage("userInfo", JSON.stringify(res.data.userInfo));
      return res;
    },
    userLogout: async () => {
      await fetchLogout();
      get().clearUser();
      return "success";
    },
  };
});

export default useUserStore;
