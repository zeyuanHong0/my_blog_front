// import { Link } from "react-router-dom";

import { cn } from "@/lib/utils";
import useAuthDialogStore from "@/store/authDialogStore";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import ForgetPasswordForm from "./form";

const ForgetPassword = () => {
  const { setView } = useAuthDialogStore();
  return (
    <Card className={cn("relative w-full rounded-3xl py-3")}>
      <CardHeader>
        <CardTitle>忘记密码</CardTitle>
      </CardHeader>
      <CardContent>
        <ForgetPasswordForm />
        <div className="text-muted-foreground mt-4 text-right text-sm">
          <span
            className="text-primary cursor-pointer hover:underline"
            onClick={() => setView("login")}
          >
            返回登录页
          </span>
        </div>
      </CardContent>
    </Card>
  );
};

export default ForgetPassword;
