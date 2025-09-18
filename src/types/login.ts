export interface ILoginResponse {
  responseCode: string;
  responseMessage: string;
  accessToken: string;
  code: string;
  name: string;
  phone: string;
  email: string;
  profileImage: string;
  roleCode: string;
  roleName: string;
}

export interface IRegistrationResponse {
  responseCode: string;
  responseMessage: string;
}

export interface ILoginForm {
  phone: string;
  password: string;
}

export interface IRegistrationForm {
  name: string;
  phone: string;
  password: string;
  email: string;
  address: string;
}