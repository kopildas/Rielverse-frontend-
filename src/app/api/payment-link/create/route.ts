// src/app/api/payment-link/create/route.ts

import { NextResponse } from 'next/server';
import FormData from 'form-data';
import crypto from 'crypto';

// Helper function: RSA Public Encryption with chunking using crypto.createPublicKey
function rsaEncrypt(source: string, publicKey: string): string {
    // Create a KeyObject for the public key
    const keyObject = crypto.createPublicKey({
        key: publicKey,
        format: 'pem',
    });
    const buffer = Buffer.from(source, 'utf8');
    const chunkSize = 117; // For a 1024-bit key with PKCS#1 v1.5 padding (adjust if needed)
    const encryptedBuffers: Buffer[] = [];

    for (let offset = 0; offset < buffer.length; offset += chunkSize) {
        const chunk = buffer.slice(offset, offset + chunkSize);
        const encryptedChunk = crypto.publicEncrypt(
            {
                key: keyObject,
                padding: crypto.constants.RSA_PKCS1_PADDING,
            },
            chunk,
        );
        encryptedBuffers.push(encryptedChunk);
    }
    const encrypted = Buffer.concat(encryptedBuffers);
    return encrypted.toString('base64');
}

export async function POST(request: Request) {
    try {
        const body = await request.json();

        // Extract payment details from the request body
        const {
            title,
            amount,
            currency,
            description = '',
            payment_limit = '',
            expired_date,
            return_url,
            merchant_ref_no = '',
            payout = null,
        } = body;

        // 1. Generate request_time in UTC (format: YYYYMMDDHHmmss)
        const now = new Date();
        const pad = (num: number) => num.toString().padStart(2, '0');
        const request_time = `${now.getUTCFullYear()}${pad(now.getUTCMonth() + 1)}${pad(now.getUTCDate())}${pad(now.getUTCHours())}${pad(now.getUTCMinutes())}${pad(now.getUTCSeconds())}`;

        // 2. Retrieve credentials and keys from environment variables
        // Make sure these variables are correctly set in your .env file.
        const merchant_id = process.env.NEXT_PUBLIC_ABA_MERCHANT_ID as string;
        const rsa_public_key = process.env
            .NEXT_PUBLIC_ABA_RSA_PUBLIC_KEY as string;
        const api_key = process.env.NEXT_PUBLIC_ABA_API_KEY as string;
        const abaApiUrl = process.env.NEXT_PUBLIC_ABA_API_URL as string;

        
        let expiredTimestamp: string;
        if (isNaN(Number(expired_date))) {
        // Expect ISO format, for example "2025-12-12T00:00:00Z"
        const parsed = Date.parse(expired_date);
        if (isNaN(parsed)) {
            throw new Error('Invalid expiration date format; please use ISO 8601 format.');
        }
        expiredTimestamp = (parsed / 1000).toString();
        } else {
        // If it's a numeric timestamp, use it.
        expiredTimestamp = expired_date;
        }
        console.log('Using expiredTimestamp:', expiredTimestamp);
        // 3. Build the JSON payload to be encrypted.
        // Note: The PHP snippet base64-encodes the return_url before adding it.
        const payloadData = {
            mc_id: merchant_id,
            title: title,
            amount: amount,
            currency: currency,
            description: description,
            payment_limit: payment_limit,
            expired_date: expiredTimestamp, // Use the corrected value
            return_url: Buffer.from(return_url).toString('base64'),
            merchant_ref_no: merchant_ref_no,
            payout: payout,
        };

        const payloadJson = JSON.stringify(payloadData);

        // 4. Encrypt the JSON payload using RSA public encryption
        const merchant_auth = rsaEncrypt(payloadJson, rsa_public_key);

        // 5. Compute HMAC hash using SHA-512
        // Hash over: request_time + merchant_id + merchant_auth
        const b4hash = request_time + merchant_id + merchant_auth;
        const hashBuffer = crypto
            .createHmac('sha512', api_key)
            .update(b4hash)
            .digest();
        const hash = hashBuffer.toString('base64');

        // 6. Create the multipart/form-data payload
        const formData = new FormData();
        formData.append('request_time', request_time);
        formData.append('merchant_id', merchant_id);
        formData.append('merchant_auth', merchant_auth);
        // Include image handling if needed
        formData.append('hash', hash);

        // 7. Send the data to the ABA API endpoint using native fetch
        const response = await fetch(abaApiUrl, {
            method: 'POST',
            headers: formData.getHeaders(), // Attach multipart/form-data headers
            body: formData as any, // Type casting for fetch compatibility
        });

        const data = await response.json();
        return NextResponse.json(data, { status: 200 });
    } catch (error: any) {
        console.error(
            'Error creating payment link:',
            error.response?.data || error.message,
        );
        return NextResponse.json(
            { error: `Internal Server Error + ${error}` },
            { status: 500 },
        );
    }
}
