// utils/auth.ts
import { jwtDecode } from "jwt-decode";

interface DecodedToken {
    sub: number;
    user: string;
    iat: number;
}

export function decodeUserId(token: string): number | null {
    try {
        const decoded = jwtDecode<DecodedToken>(token);
        return decoded.sub;
    } catch (err) {
        console.error("Invalid token", err);
        return null;
    }
}