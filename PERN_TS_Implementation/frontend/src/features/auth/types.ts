export interface User {
    _id: string;
    name: string;
    email: string;
    pic: string;
}

/** Returned by login, signup and Google sign-in */
export interface AuthResponse extends User {
  token: string;
}