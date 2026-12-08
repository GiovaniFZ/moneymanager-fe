import httpClient from "@/core/api/httpClient";
import { Register } from "@/features/register/models/Register";

export class RegisterRepository {
    static register(registerInput: Register) {
        return httpClient.post('/api/user/register', registerInput);
    }
}