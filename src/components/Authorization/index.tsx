import React, { useEffect } from "react";

import useUserStore from "@/store/userStore";
import useAuthDialogStore from "@/store/authDialogStore";

const Authorization: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const userId = useUserStore((state) => state.userInfo?.id);
  const isAuthDialogOpen = useAuthDialogStore((state) => state.isOpen);
  const openAuthDialog = useAuthDialogStore((state) => state.openDialog);
  const isLoggingOut = useUserStore((state) => state.isLoggingOut);

  useEffect(() => {
    if (!userId && !isAuthDialogOpen && !isLoggingOut) {
      openAuthDialog("login");
    }
  }, [userId, isAuthDialogOpen, openAuthDialog, isLoggingOut]);

  if (!userId) return null;

  return <>{children}</>;
};

export default Authorization;
