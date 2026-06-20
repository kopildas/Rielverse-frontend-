import { UserRolesSchema } from '@/types/user';
import { ROUTES } from './routes';

import Agent from '@/assets/icons/agent.svg';
import Claims from '@/assets/icons/claims.svg';
import Customer from '@/assets/icons/customer.svg';
import Help from '@/assets/icons/help.svg';
import Home from '@/assets/icons/home.svg';
import Policies from '@/assets/icons/policies.svg';
import Quotation from '@/assets/icons/quotation.svg';
import Quotes from '@/assets/icons/quotes.svg';
import Commission from '@/assets/icons/commission.svg';
import PolicyRenewal from '@/assets/icons/policy_renewal.svg';
import Employee from '@/assets/icons/Employee.svg';

export const USER_NAVMAINITEMS = [
    {
        title: 'Customers',
        url: '#',
        icon: Customer.src,
        isActive: true,
        items: [
            {
                title: 'Quotes',
                url: ROUTES.DASHBOARD.QUOTES('User'),
                icon: Quotes.src,
            },
            {
                title: 'Policies',
                url: ROUTES.DASHBOARD.POLICIES,
                icon: Policies.src,
            },
            
        ],
    },
    {
        title: 'Policy Renewal',
        url: ROUTES.DASHBOARD.POLICIESRENEWAL,
        icon: PolicyRenewal.src,
    },
    {
        title: 'Claims',
        url: ROUTES.DASHBOARD.CLAIMSFORMS,
        icon: Claims.src,
    },
    {
        title: 'Get Help',
        url: '#',
        icon: Help.src,
    },
];

export const AGENT_NAVMAINITEMS = [
    {
        title: 'Customers',
        url: '#',
        icon: Customer.src,
        isActive: true,
        items: [
            {
                title: 'Quotes',
                url: ROUTES.DASHBOARD.QUOTES('User'),
                icon: Quotes.src,
            },
            {
                title: 'Policies',
                url: ROUTES.DASHBOARD.POLICIES,
                icon: Policies.src,
            },
            
        ],
    },

    {
        title: 'Commission',
        url: ROUTES.DASHBOARD.COMMISSION,
        icon: Commission.src,
    },
    {
        title: 'Policy Renewal',
        url: ROUTES.DASHBOARD.POLICIESRENEWAL,
        icon: PolicyRenewal.src,
    },
    {
        title: 'Claims',
        url: ROUTES.DASHBOARD.CLAIMSFORMS,
        icon: Claims.src,
    },
    {
        title: 'Get Help',
        url: '#',
        icon: Help.src,
    },
];

export const STORK_NAVMAINITEMS = [
    {
        title: 'Customers',
        url: '#',
        icon: Customer.src,
        isActive: true,
        items: [
            {
                title: 'Quotes',
                url: ROUTES.DASHBOARD.QUOTES('User'),
                icon: Quotes.src,
            },
            {
                title: 'Policies',
                url: ROUTES.DASHBOARD.POLICIES,
                icon: Policies.src,
            },
            
        ],
    },

    {
        title: 'Commission',
        url: ROUTES.DASHBOARD.COMMISSION,
        icon: Commission.src,
    },
    {
        title: 'Policy Renewal',
        url: ROUTES.DASHBOARD.POLICIESRENEWAL,
        icon: PolicyRenewal.src,
    },
    {
        title: 'Claims',
        url: ROUTES.DASHBOARD.CLAIMSFORMS,
        icon: Claims.src,
    },
    {
        title: 'Get Help',
        url: '#',
        icon: Help.src,
    },
];

export const SUPERUSER_NAVMAINITEMS = [
    {
        title: 'Hatchling',
        url: '#',
        icon: Claims.src,
        isActive: true,
        items: [
            {
                title: 'Quotes',
                url: ROUTES.DASHBOARD.QUOTESAGENT,
                icon: Quotes.src,
            },
            {
                title: 'Policies',
                url: ROUTES.DASHBOARD.POLICIESAGENT,
                icon: Policies.src,
            },
            {
                title: 'Policy Renewal',
                url: ROUTES.DASHBOARD.POLICIESRENEWALAGENT,
                icon: PolicyRenewal.src,
            },
            {
                title: 'Commission',
                url: ROUTES.DASHBOARD.AGENTCOMMITION,
                icon: Commission.src,
            },
        ],
    },
    {
        title: 'Stork',
        url: '#',
        icon: Claims.src,
        isActive: true,
        items: [
            {
                title: 'Quotes',
                url: ROUTES.DASHBOARD.QUOTESSTORK,
                icon: Quotes.src,
            },
            {
                title: 'Policies',
                url: ROUTES.DASHBOARD.POLICIESSTORK,
                icon: Policies.src,
            },
            {
                title: 'Policy Renewal',
                url: ROUTES.DASHBOARD.POLICIESRENEWALSTORK,
                icon: PolicyRenewal.src,
            },
            {
                title: 'Commission',
                url: ROUTES.DASHBOARD.STORKCOMMITION,
                icon: Commission.src,
            },
        ],
    },
    // TODO: task 2
    // TODO: task 3
    {
        title: 'Customers',
        url: '#',
        icon: Customer.src,
        isActive: true,
        items: [
            {
                title: 'Quotes',
                url: ROUTES.DASHBOARD.QUOTES('User'),
                icon: Quotes.src,
            },
            {
                title: 'Policies',
                url: ROUTES.DASHBOARD.POLICIES,
                icon: Policies.src,
            },
            {
                title: 'Policy Renewal',
                url: ROUTES.DASHBOARD.POLICIESRENEWAL,
                icon: PolicyRenewal.src,
            },
        ],
    },
    {
        title: 'User Management',
        url: '#',
        icon: Policies.src,
        isActive: true,
        items: [
            {
                title: 'Hatchling',
                url: ROUTES.DASHBOARD.AGENT,
                icon: Agent.src,
            },
            {
                title: 'Stork',
                url: ROUTES.DASHBOARD.STORK,
                icon: Agent.src,
            },
            {
                title: 'Employees',
                url: ROUTES.DASHBOARD.EMPLOYEES,
                icon: Employee.src,
            },
            {
                title: 'Customers',
                url: ROUTES.DASHBOARD.CUSTOMER,
                icon: Customer.src,
            },
        ],
    },
    {
        title: 'Claims',
        url: ROUTES.DASHBOARD.CLAIMS,
        icon: Claims.src,
    },
    {
        title: 'Get Help',
        url: '#',
        icon: Help.src,
    },
];

export const ADMIN_NAVMAINITEMS = [
    {
        title: 'Customer',
        url: '#',
        icon: Customer.src,
        isActive: true,
        items: [
            {
                title: 'Policies',
                url: ROUTES.DASHBOARD.POLICIES,
                icon: Policies.src,
            },
            {
                title: 'Quotes',
                url: ROUTES.DASHBOARD.QUOTES('User'),
                icon: Quotes.src,
            },
        ],
    },
    {
        title: 'Claims',
        url: ROUTES.DASHBOARD.CLAIMSFORMS,
        icon: Claims.src,
    },
    {
        title: 'Get Help',
        url: '#',
        icon: Help.src,
    },
];

export const COMMON_NAVMAINITEMS = [
    {
        title: 'Home',
        url: ROUTES.DASHBOARD.ROOT,
        icon: Home.src,
    },
    {
        title: 'Get Quotes',
        url: ROUTES.DASHBOARD.CAR,
        icon: Quotes.src,
    },
];

export const FOOTER_NAVMAINITEMS = {
    title: 'Quotation',
    url: ROUTES.DASHBOARD.QUOTATION.ROOT('coverage-selection'),
    icon: Quotation.src,
};

export const NAVMAINITEMS = {
    superAdmin: [],
    [UserRolesSchema.Enum.User]: USER_NAVMAINITEMS,
    [UserRolesSchema.Enum.Hatchling]: AGENT_NAVMAINITEMS,
    [UserRolesSchema.Enum.Stork]: STORK_NAVMAINITEMS,
    [UserRolesSchema.Enum.SuperAdmin]: SUPERUSER_NAVMAINITEMS,
    [UserRolesSchema.Enum.Admin]: ADMIN_NAVMAINITEMS,
};
