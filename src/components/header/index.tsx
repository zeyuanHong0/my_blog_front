import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  CalendarDays,
  FileText,
  Hash,
  House,
  LayoutGrid,
  LogOut,
  Pencil,
} from "lucide-react";
import classNames from "classnames";

import { cn } from "@/lib/utils";
import { NICKNAME } from "@/constants";
import { useActiveNav } from "@/hooks/useActiveNav";
import useAuthDialogStore from "@/store/authDialogStore";
import useUserStore from "@/store/userStore";

import { SvgIcon } from "@/components/Icon";
import ThemeModeSwitcher from "@/components/ThemeModeSwitcher";
import ConfirmDialog from "@/components/confirm-dialog";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button as UiButton } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import LogoIcon from "/blog.svg?raw";

const Header: React.FC = () => {
  const openAuthDialog = useAuthDialogStore((state) => state.openDialog);
  const userInfo = useUserStore((state) => state.userInfo);
  const userId = userInfo?.id;
  const userLogout = useUserStore((state) => state.userLogout);
  const setIsLoggingOut = useUserStore((state) => state.setIsLoggingOut);
  const [logoutConfirmOpen, setLogoutConfirmOpen] = useState(false);
  const handleLogout = async () => {
    try {
      await userLogout();
      setIsLoggingOut(false);
    } catch (error) {
      console.error("退出登录失败:", error);
    }
  };
  const navList = [
    { label: "首页", path: "/", icon: House },
    { label: "文章", path: "/blogs", icon: FileText },
    { label: "分类", path: "/categories", icon: LayoutGrid },
    { label: "标签", path: "/tags", icon: Hash },
    {
      label: "归档",
      path: "/archives",
      icon: CalendarDays,
    },
    // { label: "关于", path: "/about" },
  ];
  const { isActive } = useActiveNav(navList);

  const navClass = (path: string) => {
    return classNames(
      "cursor-pointer px-4 py-2 text-sm transition-colors hover:font-semibold hover:text-foreground",
      {
        "text-foreground font-semibold": isActive(path),
        "text-muted-foreground": !isActive(path),
      },
    );
  };
  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-50 w-full backdrop-blur transition-all",
          "bg-background/50 border-border border-b",
        )}
      >
        <div className="mx-auto flex h-16 w-full items-center justify-between p-4 sm:p-8 md:max-w-screen-md 2xl:max-w-screen-xl">
          {/* logo */}
          <div className="flex items-center gap-4">
            <Link to="/" className="flex items-center md:hidden">
              <SvgIcon className="h-7 w-7" icon={LogoIcon} />
              <span className="text-foreground ml-2 text-sm font-semibold">
                {NICKNAME}
              </span>
            </Link>
            <Link to="/" className="mr-4 hidden md:flex md:items-center">
              <SvgIcon className="h-8 w-8" icon={LogoIcon} />
              <span className="text-foreground ml-2 text-base font-semibold">
                {NICKNAME}
              </span>
            </Link>
          </div>

          {/* 导航 */}
          <div className="flex items-center">
            {/* nav */}
            <div
              className="mr-8 hidden items-center gap-3 md:flex"
              aria-label="主导航"
            >
              {navList.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={navClass(item.path)}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
          {/* 右侧按钮 */}
          <div className="flex items-center gap-3 md:gap-6">
            {!userId ? (
              <UiButton
                type="button"
                size="sm"
                className="rounded-full"
                onClick={() => openAuthDialog("login")}
              >
                登录
              </UiButton>
            ) : (
              <DropdownMenu modal={false}>
                <DropdownMenuTrigger asChild>
                  <UiButton
                    type="button"
                    variant="outline"
                    size="icon"
                    className="h-10 w-10 rounded-full p-0"
                    aria-label="用户菜单"
                  >
                    <Avatar className="h-8 w-8">
                      <AvatarImage
                        src={
                          userInfo?.avatar ||
                          "https://www.zlyhub.com/images/blog.png"
                        }
                        alt={userInfo?.username || "用户头像"}
                      />
                      <AvatarFallback>
                        {userInfo?.username?.slice(0, 1) || "U"}
                      </AvatarFallback>
                    </Avatar>
                  </UiButton>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-60">
                  <DropdownMenuLabel className="p-0 font-normal">
                    <div className="flex items-center gap-3 px-2 py-2">
                      <Avatar className="h-10 w-10">
                        <AvatarImage
                          src={
                            userInfo?.avatar ||
                            "https://www.zlyhub.com/images/blog.png"
                          }
                          alt={userInfo?.username || "用户头像"}
                        />
                        <AvatarFallback>
                          {userInfo?.username?.slice(0, 1) || "U"}
                        </AvatarFallback>
                      </Avatar>
                      <div className="grid min-w-0 flex-1 text-left text-sm leading-tight">
                        <span className="truncate font-medium">
                          {userInfo?.username || "用户"}
                        </span>
                        {userInfo?.email && (
                          <span className="text-muted-foreground truncate text-xs">
                            {userInfo.email}
                          </span>
                        )}
                      </div>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <Link to="/admin" target="_blank" rel="noopener noreferrer">
                      <Pencil />
                      前往创作者中心
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem
                    className="text-red-600 focus:bg-red-100 focus:text-red-700 dark:focus:bg-red-950 dark:focus:text-red-500"
                    onSelect={() => setLogoutConfirmOpen(true)}
                  >
                    <LogOut />
                    退出登录
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            )}
            {/* 主题切换 */}
            <ThemeModeSwitcher />
          </div>
        </div>
      </header>
      <nav
        aria-label="移动端主导航"
        className="border-border/70 bg-background/85 fixed inset-x-0 bottom-[calc(env(safe-area-inset-bottom)+0.75rem)] z-50 mx-auto flex w-[calc(100%-1.5rem)] max-w-[420px] items-center gap-1 rounded-[1.4rem] border p-1.5 shadow-lg shadow-black/10 backdrop-blur-xl md:hidden"
      >
        {navList.map((item) => {
          const active = isActive(item.path);

          return (
            <Link
              key={item.path}
              to={item.path}
              aria-current={active ? "page" : undefined}
              className={cn(
                "flex min-w-0 flex-1 flex-col items-center justify-center gap-1 rounded-[1rem] py-2 text-[10px] transition-all",
                active
                  ? "bg-primary/10 text-primary font-semibold"
                  : "text-muted-foreground hover:bg-accent/70 hover:text-foreground",
              )}
            >
              <item.icon size={19} strokeWidth={active ? 2.25 : 1.75} />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>
      <ConfirmDialog
        title="退出登录"
        description="确定要退出登录吗？"
        isOpen={logoutConfirmOpen}
        onOpenChange={setLogoutConfirmOpen}
        onCancel={() => setLogoutConfirmOpen(false)}
        onConfirm={handleLogout}
      />
    </>
  );
};

export default Header;
