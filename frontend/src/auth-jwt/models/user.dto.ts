
export interface User {
    id: number
    email: string
    password: string
    createdAt: Date
    updatedAt: Date
    verified: boolean
}

export interface UserDTO extends Partial<User> {}
export interface UserSafeDTO extends Omit<User, 'password'>{}

export interface UserLoginDTO extends Pick<User, "email" | "password"> {}
export interface UserRegisterDTO extends Omit<User, "id" | "createdAt" | "updatedAt" | "verified"> {}

export interface UserCreateDTO extends Omit<User, "id"| "createdAt"| "updatedAt"| "verified"> {}
export interface UserReadDTO extends Pick<User, "email"| "id"> {}
export interface UserUpdateDTO extends Omit<User, "id"| "createdAt"| "updatedAt"> {}
export interface UserDeleteDTO extends Pick<User, "email"| "id"> {}