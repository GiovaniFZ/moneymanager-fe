import { create } from 'axios';

const httpClient = create({
  baseURL: process.env.EXPO_PUBLIC_BASE_URL,
});

export default httpClient;
