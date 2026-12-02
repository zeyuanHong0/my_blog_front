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
  username?: string;
  password?: string;
  confirmPassword?: string;
}
