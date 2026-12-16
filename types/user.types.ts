export interface User {
  id: string;
  username: string;
  email: string;
  accountType: string;
  gender: 0 | 1 | 2;
  profession: string | null;
  remark: string | null;
  avatar: string | null;
}
