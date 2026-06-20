
"use client";

import { ToastError } from "@/components/ui/custom/toast";
import RielInterceptor from "@/lib/interceptor";
import { useState, FormEvent } from "react";

export default function CreatePaymentLinkPage() {
    const now = Math.floor(Date.now() / 1000);
const expiration = now + 3600;
  const [formData, setFormData] = useState({
    title: "",
    amount: "",
    currency: "USD", // or "KHR"
    description: "",
    payment_limit: "",
    expired_date: expiration, // e.g., UNIX timestamp in seconds
    return_url: "",
    merchant_ref_no: "",
    payout: "", // Example: JSON string like '[{"acc":"122092016015926","amt":0.01},{"acc":"122091511120425","amt":0.02}]'
  });
  const [responseData, setResponseData] = useState<any>(null);

  // Update form data as the user types.
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // When the form is submitted, send the form data to your API endpoint.
  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
  
    const controller = new AbortController();
  
    try {
      const response = await RielInterceptor.post<
        { link: string }
      >(
        '/api/payment-link/create',
        formData,
        { signal: controller.signal }
      );
  
      setResponseData(response);
    } catch (err: any) {
      if (err.name === 'CanceledError') {
        console.error('Request canceled on cleanup');
      } else {
        ToastError('Error creating payment link: ' + err.message);
      }
      console.error('Error creating payment link:', err);
    } finally {
      controller.abort();
    }
  };

  return (
    <div style={{ padding: "2rem" }}>
      <h1>Create Payment Link</h1>
      <form onSubmit={handleSubmit} style={{ marginBottom: "2rem" }}>
        <div>
          <label htmlFor="title">Title:</label>
          <input
            type="text"
            id="title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            required
          />
        </div>
        <div>
          <label htmlFor="amount">Amount:</label>
          <input
            type="text"
            id="amount"
            name="amount"
            value={formData.amount}
            onChange={handleChange}
            required
          />
        </div>
        <div>
          <label htmlFor="currency">Currency:</label>
          <select
            id="currency"
            name="currency"
            value={formData.currency}
            onChange={handleChange}
          >
            <option value="USD">USD</option>
            <option value="KHR">KHR</option>
          </select>
        </div>
        <div>
          <label htmlFor="description">Description:</label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
          />
        </div>
        <div>
          <label htmlFor="payment_limit">Payment Limit:</label>
          <input
            type="text"
            id="payment_limit"
            name="payment_limit"
            value={formData.payment_limit}
            onChange={handleChange}
          />
        </div>
        {/* <div>
          <label htmlFor="expired_date">Expired Date (timestamp):</label>
          <input
            type="text"
            id="expired_date"
            name="expired_date"
            value={formData.expired_date}
            onChange={handleChange}
            required
          />
        </div> */}
        <div>
          <label htmlFor="return_url">Return URL:</label>
          <input
            type="text"
            id="return_url"
            name="return_url"
            value={formData.return_url}
            onChange={handleChange}
            required
          />
        </div>
        <div>
          <label htmlFor="merchant_ref_no">Merchant Ref No:</label>
          <input
            type="text"
            id="merchant_ref_no"
            name="merchant_ref_no"
            value={formData.merchant_ref_no}
            onChange={handleChange}
          />
        </div>
        <div>
          <label htmlFor="payout">Payout (JSON format):</label>
          <textarea
            id="payout"
            name="payout"
            placeholder='[{"acc":"122092016015926","amt":0.01},{"acc":"122091511120425","amt":0.02}]'
            value={formData.payout}
            onChange={handleChange}
          />
        </div>
        <button type="submit">Create Payment Link</button>
      </form>

      {responseData && (
        <div>
          <h2>API Response:</h2>
          <pre>{JSON.stringify(responseData, null, 2)}</pre>
        </div>
      )}
    </div>
  );
}
