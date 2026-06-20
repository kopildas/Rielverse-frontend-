import { create } from 'zustand';

interface AuthStore {
    user_email: string;
    setEmail: (user_email: string) => void;
    user_data_edited: boolean;
    setUserDataEdited: (user_data_edited: boolean) => void;

    user_registration: boolean;
    setUserRegistration: (user_registration: boolean) => void;
    add_agent_flag: boolean;
    setAddAgentFlag: (add_agent_flag: boolean) => void;
    user_address: string;
    setUserAddress: (user_address: string) => void;

    user_phoneNumber: string;
    setUserPhoneNumber: (user_phoneNumber: string) => void;

    user_role: "Hatchling" | "Stork" | "User" | "Admin" | "SuperAdmin";
    setUserRole: (user_role: "Hatchling" | "Stork" | "User" | "Admin" | "SuperAdmin") => void;

    user_username: string;
    setUserName: (user_username: string) => void;

    token: string ;
    setToken: (token: string ) => void;
    userId: string ;
    setUserId: (userId: string ) => void;
    id: string ;
    setId: (id: string ) => void;
    password: string ;
    setPassword: (password: string ) => void;
}

export const useAuthStore:any = create<AuthStore>((set) => ({
    token: '',
    setToken: (token) => set({ token }),

    user_data_edited: false,
    setUserDataEdited: (user_data_edited) => set({ user_data_edited }),
    
    user_email: '',
    setEmail: (user_email) => set({ user_email }),

    user_registration: false,
    setUserRegistration: (user_registration) => set({ user_registration }),
    add_agent_flag: false,
    setAddAgentFlag: (add_agent_flag) => set({ add_agent_flag }),

    user_phoneNumber: '',
    setUserPhoneNumber: (user_phoneNumber) => set({ user_phoneNumber }),

    user_address: '',
    setUserAddress: (user_address) => set({ user_address }),

    user_role: 'User',
    setUserRole: (user_role) => set({ user_role }),

    user_username: '',
    setUserName: (user_username) => set({ user_username }),


    userId: '',
    setUserId: (userId) => set({ userId }),
    id: '',
    setId: (id) => set({ id }),
    password: '',
    setPassword: (password) => set({ password }),
}));
