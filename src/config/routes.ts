export const ROOTS = {
    ROOT: "/",
    CAR: "/car",
    AUTH: "/auth",
    DASHBOARD: "/dashboard",
    API: "/api"
}

export const ROUTES = {
  AUTH: {
    SIGNUP: '/signup',
    STORKSIGNUP: '/signup/stork',
    HATCHLINGSIGNUP: '/signup/hatchling',
    LOGIN: '/login',
    STORKLOGIN: '/login/stork',
    HATCHLOGIN: '/login/hatchling',
    FORGOT: '/forgot',
  },
  DASHBOARD: {
    HOMEPAGE: ROOTS.ROOT,
    CAR: `${ROOTS.CAR}`,
    ROOT: ROOTS.DASHBOARD,
    TASKS: `${ROOTS.DASHBOARD}/tasks`,
    COMMISSION: `${ROOTS.DASHBOARD}/commission`,
    EMPLOYEES: `${ROOTS.DASHBOARD}/employees`,
    CUSTOMER: `${ROOTS.DASHBOARD}/customer`,
    // POLICIES: `${ROOTS.DASHBOARD}/policies`,
    POLICIES: `${ROOTS.DASHBOARD}/policies`,
    POLICIESRENEWAL: `${ROOTS.DASHBOARD}/policy-renewal`,

    AGENTCOMMITION: `${ROOTS.DASHBOARD}/agent-commition`,
    STORKCOMMITION: `${ROOTS.DASHBOARD}/stork-commition`,
    
    POLICIESAGENT: `${ROOTS.DASHBOARD}/policies/agent`,
    POLICIESSTORK: `${ROOTS.DASHBOARD}/policies/stork`,

    POLICIESRENEWALAGENT: `${ROOTS.DASHBOARD}/policy-renewal/agent`,
    POLICIESRENEWALSTORK: `${ROOTS.DASHBOARD}/policy-renewal/stork`,
   
    QUOTESAGENT: `${ROOTS.DASHBOARD}/quotes/agent`,
    QUOTESSTORK: `${ROOTS.DASHBOARD}/quotes/stork`,

    QUOTATION: {
      ROOT: (form: string) => `${ROOTS.DASHBOARD}/quotation`,
    },
    //   QUOTES: `${ROOTS.DASHBOARD}/quotes`,
    QUOTES: (role?: "Agent" | "User") =>
      `${ROOTS.DASHBOARD}/quotes`,
    CLAIMS: `${ROOTS.DASHBOARD}/claims`,
    CLAIMSFORMS: `${ROOTS.DASHBOARD}/claimsform`,
    AGENT: `${ROOTS.DASHBOARD}/agent`,
    STORK: `${ROOTS.DASHBOARD}/stork`,

  },
  API: {
    AUTH: {
      LOGOUT: `${ROOTS.API}/auth/logout`,
    },
  },
};