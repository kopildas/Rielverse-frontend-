'use client';

import { useAuthStore } from '@/store/authStore';
import React from 'react';
import {COMMON_NAVMAINITEMS, AGENT_NAVMAINITEMS, SUPERUSER_NAVMAINITEMS, ADMIN_NAVMAINITEMS, USER_NAVMAINITEMS, NAVMAINITEMS } from '@/config/routes-dashboard';
import { NavMain } from './nav-main';

const ClientSideNavMain = () => {
  const { user_role } = useAuthStore() as { user_role: keyof typeof NAVMAINITEMS };

  const roleBasedItems = NAVMAINITEMS[user_role] || [];
  const items = [
    ...COMMON_NAVMAINITEMS,
    // ...(user_role === 'Agent' ? AGENT_NAVMAINITEMS : user_role === 'SuperAdmin' ? SUPERUSER_NAVMAINITEMS : user_role === 'Admin' ? ADMIN_NAVMAINITEMS :  USER_NAVMAINITEMS ),
    ...roleBasedItems,
  ];

  return <NavMain items={items} />;
};

export default ClientSideNavMain;
