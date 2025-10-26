
import { NextRequest } from 'next/server';
import jwt from 'jsonwebtoken';
import { cookies } from 'next/headers';

const secret = process.env.JWT_SECRET || 'your-secure-secret';

interface VerifiedToken {
  userId: string;
  role: 'ADMIN' | 'USER';
  name: string;
  email: string;
  iat: number;
  exp: number;
}

export async function verifyAuth(req: NextRequest): Promise<VerifiedToken> {
    const token = req.cookies.get('token')?.value;

    if (!token) {
        throw new Error('Missing token');
    }

    try {
        const decoded = jwt.verify(token, secret) as VerifiedToken;
        return decoded;
    } catch (err) {
        throw new Error('Invalid token');
    }
}

export function getAuth() {
   const token = cookies().get('token')?.value;
   if (!token) return null;

   try {
     const decoded = jwt.verify(token, secret) as VerifiedToken;
     return decoded;
   } catch (error) {
     return null;
   }
}
