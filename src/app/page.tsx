'use client';

import { useEffect } from 'react';
import Footer from '@/components/footer/Footer';
import LandingPage from '@/components/landingPage/LandingPage';
import TheHeader from '@/components/landingPage/the-header';
import RielInterceptor from '@/lib/interceptor';
import { useAuthStore } from '@/store/authStore';

export default function Page() {
  const {
    setEmail,
    setUserPhoneNumber,
    setUserAddress,
    setUserRole,
    setUserName,
    setUserId,
    setEffectiveDate,
        setPolicyStartDate,
        setPlanType,
        setEngineSize,
        setSumInsured,
        setSelectedBrand,
        setSelectedCarModel,
        setYearManufacture,
  } = useAuthStore();

  // Simple helper to read a named cookie
  function getCookie(name: string): string | undefined {
    const match = document.cookie
      .split('; ')
      .find((c) => c.startsWith(name + '='));
    if (!match) return undefined;
    return decodeURIComponent(match.split('=')[1]);
  }

  useEffect(() => {
    const fetchQuotation = async () => {
      try {
        // 1️⃣  Authenticate / observer
        const { data } = await RielInterceptor.post('/api/auth/observer', {});
        if (data.role !== localStorage.getItem('role')) {
          // clear out stale tokens
          localStorage.clear();
          document.cookie = 'token=; max-age=0; path=/';
          document.cookie = 'user_email=; max-age=0; path=/';
        }
        // hydrate store
        setUserId(data.userId);
        setUserName(data.username);
        setUserRole(data.role);
        setUserAddress(data.address);
        setUserPhoneNumber(data.phoneNumber);
        setEmail(data.email);

        // 2️⃣  Grab  cookies
        const token       = getCookie('token');
        const quoteStepId = getCookie('quote_step_id');
        const userEmail   = getCookie('user_email');

        if (!token || !quoteStepId || !userEmail) return;

        // 3️⃣  Fetch step‑data
        const url = `/api/service/get-quote-step-upload/${quoteStepId}` +
                    `?user=${encodeURIComponent(userEmail)}`;
        const resp = await fetch(
          `${process.env.NEXT_PUBLIC_TEST_SERVER}${url}`,
          {
            method: 'GET',
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${token}`,
            },
          }
        );
        if (!resp.ok) throw new Error(await resp.text());
        const { step } = await resp.json();

        // 4️⃣ Persist it in a cookie (optional)
        const stepJson = encodeURIComponent(JSON.stringify({ step }));

        // 4️⃣  Store stepJson in a cookie for 1 year
        const maxAgeSeconds = 60 * 60 * 24 * 365;
        const sameSite      = 'Lax';
        const secureFlag    = process.env.NODE_ENV === 'production'
                              ? '; Secure'
                              : '';

        document.cookie =
          `quote_step_data=${stepJson}` +
          `; Max-Age=${maxAgeSeconds}` +
          `; Path=/` +
          `; SameSite=${sameSite}`
        //   secureFlag;

        // // 5️⃣  (Optional) Branch on the step value
        // if (stepData.step.step === 1) {
        //   window.location.href = '/car/qoute';
        // } else if (stepData.step.step === 2) {
        //   window.location.href = '/car/qoute/confirmation';
        // }

              // 5️⃣ **Hydrate zustand store** from the API result
      const d = step.data;
      setPlanType(d.PlanType);
      setEffectiveDate(d.EffectiveDate);
      // if policyStartDate should match EffectiveDate - 1 day:
      setPolicyStartDate(new Date(d.EffectiveDate).toISOString().slice(0, 10));

      const risk = d.PolicyLobList[0].PolicyRiskList[0];
      setEngineSize(risk.EngineCapacity);
      setSumInsured(risk.SumInsuredOption);

      // If you captured make/model/manufacture:
      if ('Make' in risk) {
        setSelectedBrand(risk.Make!);
        setSelectedCarModel(risk.Model!);
        setYearManufacture(risk.ManufactureDate!);
      }
    

      } catch (err) {
        console.error('Error fetching observer/quote‑step:', err);
      }
    };

    fetchQuotation();
  }, []);

  return (
    <>
      <TheHeader />
      <LandingPage />
      <Footer />
    </>
  );
}
