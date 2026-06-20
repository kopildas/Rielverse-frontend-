'use server'

import { UserSignupTypes, UserTypes } from "@/types/user";
import fetchAPI, { type ResponseType } from "../lib/fetch";
import { cookies } from "next/headers";
import { jwtEncrypt } from "@/lib/jwt";
import { JWTPayload } from "jose";

export async function SignupAction(value: UserSignupTypes): Promise<[ResponseType<null> | null, string | null]> {
    try {
      const { name, ...rest } = value;
      const BASE_URL = process.env.NEXT_PUBLIC_TEST_SERVER;
      // console.log("BASE_URL "+BASE_URL)

      const [req, error] = await fetchAPI({
        url: `/auth/register`,
        request: {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({ name: name.toLocaleLowerCase(), ...rest })
        }
      });
  
      // Check if req is null before proceeding
      if (!req) {
        return [null, error ?? 'No response returned from server'];
      }
  
      const res = await req.json() as ResponseType<null>;
    //  console.log("res reg "+res)
      // Check if the response is not ok
      if (!req.ok) {
        return [null, res.message || 'Error signing up'];
      }
  
      return [res, error];
    } catch (error: any) {
      return [null, error.message || 'Network error'];
    }
  }
  

export async function LoginAction(value: { email: string, password: string }): Promise<[ResponseType<UserTypes> | null, string | null]> {
    const cookie = await cookies()
    const [req, error] = await fetchAPI({
        url: '/auth/login',
        request: {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                email: value.email.toLocaleLowerCase(),
                password: value.password
            })
        }
    })

    const res = req ? await req.json() as ResponseType<UserTypes> : null;

    if (res) {
        // const exp = new Date(res.data.expiresIn)
        const exp = new Date((res.data as any).expiresIn);

        const encryptedSessionData = await jwtEncrypt(res.data as unknown as JWTPayload, exp)
        cookie.set('user', encryptedSessionData, {
            secure: process.env.NODE_ENV === 'production',
            httpOnly: true,
            path: "/",
            expires: exp
        })
    }

    return [res, error]
}

export async function ForgotAction(email: string): Promise<[ResponseType<null> | null, string | null]> {
    const [req, error] = await fetchAPI({
        url: '/auth/forgot',
        request: {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ email })
        }
    })

    const res = req ? await req.json() as ResponseType<null> : null;

    return [res, error]
}

export async function RestAction(email: string, password: string, token: string): Promise<[ResponseType<null> | null, string | null]> {
    const [req, error] = await fetchAPI({
        url: '/auth/forgot/reset',
        request: {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ email, password, token })
        }
    })

    const res = req ? await req.json() as ResponseType<null> : null;

    return [res, error]
}