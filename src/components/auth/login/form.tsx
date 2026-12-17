import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Loader2 } from "lucide-react";
import { z } from "zod";

import useUserStore from "@/store/userStore";
import useAuthDialogStore from "@/store/authDialogStore";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { showInfoToast } from "@/components/toast";

const formSchema = z.object({
  email: z.email({ message: "请输入有效的邮箱地址" }),
  password: z
    .string()
    .min(6, { message: "密码至少需要 6 位" })
    .max(30, { message: "密码不能超过 30 位" }),
});

interface LoginFormProps {
  onLoggingChange?: (isLogging: boolean) => void;
}

const LoginForm = ({ onLoggingChange }: LoginFormProps) => {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });
  const { userLogin, getUserInfo } = useUserStore();
  const { closeDialog } = useAuthDialogStore();

  // 提交事件
  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    onLoggingChange?.(true);
    try {
      await userLogin(values);
      await getUserInfo();
      closeDialog();
      showInfoToast("登录成功");
    } catch (error) {
      // 登录失败处理
      console.error("登录失败:", error);
    } finally {
      onLoggingChange?.(false);
    }
  };

  return (
    <Form {...form}>
      <form
        className="space-y-6"
        autoComplete="off"
        onSubmit={form.handleSubmit(onSubmit)}
      >
        {/* 邮箱 */}
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>邮箱</FormLabel>
              <FormControl>
                <Input placeholder="请输入邮箱" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* 密码 */}
        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem>
              <FormLabel>密码</FormLabel>
              <FormControl>
                <Input type="password" placeholder="请输入密码" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button
          type="submit"
          className="bg-foreground text-background w-full"
          disabled={form.formState.isSubmitting}
        >
          {form.formState.isSubmitting ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              登录中...
            </>
          ) : (
            "登录"
          )}
        </Button>
      </form>
    </Form>
  );
};

export default LoginForm;
