import { createAuthClient } from "better-auth/react";
import { expoClient } from "@better-auth/expo/client";
import * as SecureStore from "expo-secure-store";

export const authClient = createAuthClient({
  baseURL: `${process.env.EXPO_PUBLIC_BACKEND_URL}/auth`,
  plugins: [
    expoClient({
      scheme: "ffpmobile",
      storagePrefix: "ffp-mobile",
      storage: SecureStore,
    }),
  ],
});
