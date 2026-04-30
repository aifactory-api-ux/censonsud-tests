export interface UserBase {
  id: number;
  email: string;
  full_name: string;
  is_active: boolean;
}

export interface UserCreate {
  email: string;
  full_name: string;
  password: string;
}

export interface UserLogin {
  email: string;
  password: string;
}

export type UserOut = UserBase;

export interface Token {
  access_token: string;
  token_type: string;
}
