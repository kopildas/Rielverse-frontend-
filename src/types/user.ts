import { z } from "zod";

export const UserRolesSchema = z.enum(['User', 'Admin' ,'SuperAdmin','Hatchling','Stork']);
export type UserRolesTypes = z.infer<typeof UserRolesSchema>;

export interface UserSignupTypes {
    email: string;
    name: string;
    role: UserRolesTypes;
    address?: string;
    phone: string;
    password: string;
    registerDoc: string;
    emailActive: string;
    accountApproved: string;
    // address: string;
}

export interface UserTypes extends UserSignupTypes {
    _id: string;
    isEmail: string;
    UserId: string;
    accessToken: string;
}