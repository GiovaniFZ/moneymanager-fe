import httpClient from "@/core/api/httpClient";
import { Auth } from "../models/Auth";

export class AuthRepository {
    static async authenticate(authInput: Auth) {
        return await httpClient.post('/api/user/login', authInput);
    }
}