// src/dummyUser.tsx
'use client';

import { useAuthStore } from "@/store/authStore";

const DummyUser = () => {
  const {
    user_email,
    user_address,
    user_phoneNumber,
    user_role,
    user_username,
    userId,
    token
  } = useAuthStore();

  return {
    _id: userId,
    name: user_username,
    email: user_email,
    role: user_role,
    address: user_address,
    phone: user_phoneNumber,
    password: '',
    registerDoc: '',
    emailActive: 'true',
    accountApproved: 'true',
    isEmail: 'true',
    UserId: userId,
    accessToken: token
  };
};

export default DummyUser;
