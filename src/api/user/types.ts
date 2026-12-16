export interface SignUpData {
  email: string;
  password: string;
  emailCode: string;
}

export interface SignInData {
  email: string;
  password: string;
}

export interface ListParams {
  name?: string;
  pageNum: number;
  pageSize: number;
}

export interface UserStatus {
  id: string;
  status: 0 | 1;
}

export interface UpdateProfile {
  username: string;
  gender: 0 | 1 | 2; // 0: 未知, 1: 男, 2: 女
  profession?: string | null;
  remark?: string | null;
  avatar?: string | null;
}

export interface UpdateUserPassword {
  oldPassword: string;
  newPassword: string;
  confirmPassword: string;
}
