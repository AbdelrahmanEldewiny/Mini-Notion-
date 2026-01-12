export type RegisterDTO = {
  email: string;
  password: string;
};

export type LoginDTO = {
  email: string;
  password: string;
};

export type PublicUser = {
  id: string;
  email: string;
};

// Session typing
declare module "express-session" {
  interface SessionData {
    userId?: string;
  }
}
