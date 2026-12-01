import useAuthDialogStore from "@/store/authDialogStore";

import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import Login from "@/components/auth/login/index";
import Register from "@/components/auth/register/index";
import ForgetPassword from "@/components/auth/forget-password/index";

const AuthDialog = () => {
  const { isOpen, openDialog, closeDialog, view } = useAuthDialogStore();

  return (
    <Dialog
      open={isOpen}
      onOpenChange={(open) => (open ? openDialog() : closeDialog())}
    >
      <DialogContent
        aria-describedby={undefined}
        className="max-h-[90dvh] w-[calc(100%-2rem)] overflow-y-auto rounded-3xl border-0 bg-transparent p-0 shadow-none sm:max-w-[400px]"
      >
        <DialogTitle className="sr-only">
          {view === "login"
            ? "登录"
            : view === "register"
              ? "注册"
              : "忘记密码"}
        </DialogTitle>

        {view === "login" && <Login />}
        {view === "register" && <Register />}
        {view === "forgetPassword" && <ForgetPassword />}
      </DialogContent>
    </Dialog>
  );
};

export default AuthDialog;
