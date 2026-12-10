import React, { useState } from "react";
import { EyeIcon, EyeOffIcon } from "lucide-react";

import { cn } from "@/lib/utils";

import BreadCrumb from "@/components/base/bread-crumb";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group";

const AdminProfile = () => {
  const navList = [
    { name: "首页", href: "/admin" },
    { name: "创作者信息", href: "/admin/profile" },
  ];
  const tabList = [
    {
      label: "个人信息",
      value: "overview",
    },
    {
      label: "账号设置",
      value: "settings",
    },
  ];
  const [activeTab, setActiveTab] = useState(tabList[0].value);
  const [passwordVisible, setPasswordVisible] = useState({
    old: false,
    next: false,
    confirm: false,
  });

  const togglePasswordVisible = (field: "old" | "next" | "confirm") => {
    setPasswordVisible((prev) => ({
      ...prev,
      [field]: !prev[field],
    }));
  };

  const handleUploadClick = () => {
    const fileInput = document.getElementById(
      "avatar-upload",
    ) as HTMLInputElement;
    if (fileInput) {
      fileInput.click();
    }
  };

  const handleAvatarFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const ALLOW_TYPES = ["image/jpeg", "image/png", "image/webp"];
    const MAX_SIZE = 2 * 1024 * 1024; // 2MB

    if (!ALLOW_TYPES.includes(file.type)) {
      console.error("不支持的文件类型");
      e.currentTarget.value = "";
      return;
    }
    if (file.size > MAX_SIZE) {
      console.error("文件大小超过限制");
      e.currentTarget.value = "";
      return;
    }
    // 上传...
  };

  // 个人信息内容组件
  const overviewContent = (
    <>
      <div className="flex flex-col gap-8 lg:flex-row lg:gap-10">
        {/* 表单 */}
        <div className="w-full space-y-5 lg:min-w-0 lg:flex-1">
          <Field>
            <FieldLabel htmlFor="nickname">昵称</FieldLabel>
            <Input id="nickname" type="text" placeholder="请输入昵称" />
          </Field>
          <Field>
            <FieldLabel htmlFor="gender">性别</FieldLabel>
            <Select>
              <SelectTrigger id="gender">
                <SelectValue placeholder="请选择性别" />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  <SelectItem value="male">男</SelectItem>
                  <SelectItem value="female">女</SelectItem>
                  <SelectItem value="other">未知</SelectItem>
                </SelectGroup>
              </SelectContent>
            </Select>
          </Field>
          <Field>
            <FieldLabel htmlFor="job">职业</FieldLabel>
            <Input id="job" type="text" placeholder="请输入职业" />
          </Field>
          <Field>
            <FieldLabel htmlFor="remark">备注</FieldLabel>
            <Textarea id="remark" placeholder="请输入个人简介" />
          </Field>
        </div>
        {/* 头像 */}
        <div className="w-full lg:w-72 lg:shrink-0">
          <div className="bg-muted/20 rounded-xl p-6">
            <div className="flex flex-col items-center gap-3 text-center">
              <div
                className={cn(
                  "!border-primary/40 p-0.3 rounded-full border-2 border-dashed",
                  "duration-200,hover:!border-foreground cursor-pointer transition-colors",
                )}
                onClick={handleUploadClick}
              >
                <img
                  src="https://www.zlyhub.com/images/blog.png"
                  alt="avatar"
                  className="ring-background h-28 w-28 rounded-full object-cover"
                />
              </div>
              <Button
                type="button"
                variant="outline"
                className="hover:!bg-accent/40 rounded-full px-5 transition-colors"
                onClick={handleUploadClick}
              >
                更换头像
              </Button>
              <p className="text-muted-foreground text-xs leading-5">
                图片大小不超过 2MB
              </p>
            </div>
          </div>
        </div>
        <input
          type="file"
          accept="image/*"
          className="hidden"
          id="avatar-upload"
          onChange={handleAvatarFileChange}
        />
      </div>
      {/* 分割线 */}
      <div className="border-border/60 mt-10 w-full border-t"></div>
      {/* 保存按钮 */}
      <div className="mt-7 flex justify-end">
        <Button type="button" className="min-w-24">
          保存修改
        </Button>
      </div>
    </>
  );

  // 账号设置内容组件
  const settingsContent = (
    <>
      {/* 邮箱 */}
      <div className="mt-2 flex items-center gap-4">
        <h2 className="text-muted-foreground text-sm font-medium">邮箱</h2>
        <p className="text-foreground/90 text-sm">example@example.com</p>
      </div>
      <div className="border-border/60 mt-6 mb-8 w-full border-t"></div>
      <div className="flex flex-col gap-5">
        <h2 className="text-foreground/95 text-base font-semibold">修改密码</h2>
        {/* 表单 */}
        <div className="w-full space-y-5 lg:w-1/2">
          <Field>
            <FieldLabel htmlFor="old-password">原密码</FieldLabel>
            <InputGroup>
              <InputGroupInput
                id="old-password"
                type={passwordVisible.old ? "text" : "password"}
                placeholder="请输入原密码"
              />
              <InputGroupAddon align="inline-end">
                <InputGroupButton
                  type="button"
                  variant="ghost"
                  size="icon-xs"
                  aria-label={passwordVisible.old ? "隐藏原密码" : "显示原密码"}
                  onClick={() => togglePasswordVisible("old")}
                >
                  {passwordVisible.old ? <EyeIcon /> : <EyeOffIcon />}
                </InputGroupButton>
              </InputGroupAddon>
            </InputGroup>
          </Field>
          <Field>
            <FieldLabel htmlFor="new-password">新密码</FieldLabel>
            <InputGroup>
              <InputGroupInput
                id="new-password"
                type={passwordVisible.next ? "text" : "password"}
                placeholder="请输入新密码"
              />
              <InputGroupAddon align="inline-end">
                <InputGroupButton
                  type="button"
                  variant="ghost"
                  size="icon-xs"
                  aria-label={
                    passwordVisible.next ? "隐藏新密码" : "显示新密码"
                  }
                  onClick={() => togglePasswordVisible("next")}
                >
                  {passwordVisible.next ? <EyeIcon /> : <EyeOffIcon />}
                </InputGroupButton>
              </InputGroupAddon>
            </InputGroup>
          </Field>
          <Field>
            <FieldLabel htmlFor="confirm-password">确认新密码</FieldLabel>
            <InputGroup>
              <InputGroupInput
                id="confirm-password"
                type={passwordVisible.confirm ? "text" : "password"}
                placeholder="请再次输入新密码"
              />
              <InputGroupAddon align="inline-end">
                <InputGroupButton
                  type="button"
                  variant="ghost"
                  size="icon-xs"
                  aria-label={
                    passwordVisible.confirm ? "隐藏确认密码" : "显示确认密码"
                  }
                  onClick={() => togglePasswordVisible("confirm")}
                >
                  {passwordVisible.confirm ? <EyeIcon /> : <EyeOffIcon />}
                </InputGroupButton>
              </InputGroupAddon>
            </InputGroup>
          </Field>
        </div>
      </div>
      {/* 分割线 */}
      <div className="border-border/60 mt-10 w-full border-t"></div>
      {/* 保存按钮 */}
      <div className="mt-7 flex justify-end">
        <Button type="button" className="min-w-24">
          保存修改
        </Button>
      </div>
    </>
  );

  return (
    <>
      <div className="max-w-wrapper mx-auto flex flex-col gap-y-7 p-5 md:p-6 lg:p-7">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-semibold tracking-tight">创作者信息</h2>
        </div>
        <div>
          <BreadCrumb list={navList} />
        </div>

        <div className="border-border/80 mt-2 inline-flex w-fit shrink-0 gap-1 border-b">
          {tabList.map((item) => (
            <div
              key={item.value}
              className={cn(
                "-mb-px cursor-pointer px-5 pt-2.5 pb-3.5 text-sm font-medium transition-colors",
                activeTab === item.value
                  ? "!border-foreground text-foreground border-b-2"
                  : "text-muted-foreground hover:text-foreground/90",
              )}
              onClick={() => setActiveTab(item.value)}
            >
              {item.label}
            </div>
          ))}
        </div>

        <div>
          {activeTab === "overview" && overviewContent}
          {activeTab === "settings" && settingsContent}
        </div>
      </div>
    </>
  );
};

export default AdminProfile;
