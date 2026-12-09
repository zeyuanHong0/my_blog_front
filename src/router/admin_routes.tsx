/* eslint-disable react-refresh/only-export-components */
import React, { lazy } from "react";

import Login from "@/pages/admin/login";
import Register from "@/pages/admin/register";
import ForgetPassword from "@/pages/admin/forget-password";
import AdminLayout from "@/pages/admin/layout";
import Authorization from "@/components/Authorization";
import AdminGuard from "@/components/Authorization/AdminGuard";
import SuspenseWrapper from "@/components/SuspenseWrapper";

const AdminHome = lazy(() => import("@/pages/admin/home"));
const AdminBlogList = lazy(() => import("@/pages/admin/blog/list/index"));
const AdminBlogCreate = lazy(
  () => import("@/pages/admin/blog/form/blog-create-page"),
);
const AdminBlogEdit = lazy(
  () => import("@/pages/admin/blog/form/blog-edit-page"),
);
const AdminTagList = lazy(() => import("@/pages/admin/tag/list/index"));
const AdminCategoryList = lazy(
  () => import("@/pages/admin/category/list/index"),
);
const AdminUser = lazy(() => import("@/pages/admin/user/index"));
const AdminProfile = lazy(() => import("@/pages/admin/profile"));

const adminRoutes = [
  {
    path: "/auth/login",
    element: <Login />,
  },
  {
    path: "/auth/register",
    element: <Register />,
  },
  {
    path: "/auth/forget-password",
    element: <ForgetPassword />,
  },
  {
    path: "/admin",
    element: (
      <Authorization>
        <AdminLayout />
      </Authorization>
    ),
    children: [
      {
        index: true,
        element: SuspenseWrapper(AdminHome),
      },
      {
        path: "home",
        element: SuspenseWrapper(AdminHome),
      },
      {
        path: "blog",
        children: [
          { index: true, element: SuspenseWrapper(AdminBlogList) },
          { path: "create", element: SuspenseWrapper(AdminBlogCreate) },
          { path: "edit/:id", element: SuspenseWrapper(AdminBlogEdit) },
        ],
      },
      {
        path: "tag",
        element: SuspenseWrapper(AdminTagList),
      },
      {
        path: "category",
        element: SuspenseWrapper(AdminCategoryList),
      },
      {
        path: "user",
        element: <AdminGuard>{SuspenseWrapper(AdminUser)}</AdminGuard>,
      },
      {
        path: "profile",
        element: SuspenseWrapper(AdminProfile),
      }
    ],
  },
];

export default adminRoutes;
