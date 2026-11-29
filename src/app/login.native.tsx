import { authClient } from "@/lib/auth-client";
import { useRouter } from "expo-router";
import { useState } from "react";
import { ActivityIndicator, Pressable, Text, TextInput } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { YGroup } from "tamagui";

type LoginResponse = {
  id: number;
  email: string;
  accessToken: string;
  refreshToken: string;
};

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const router = useRouter();

  async function handleLogin() {
    setError("");
    setIsLoading(true);

    try {
      const { error } = await authClient.signIn.email({
        email,
        password,
      });

      if (error) {
        throw new Error(error.message);
      }

      router.replace("/test");
    } catch (error) {
      setError(error instanceof Error ? error.message : "Something went wrong");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <SafeAreaView className="flex-1 justify-center px-6">
      <Text className="mb-2 text-3xl text-white font-bold">Welcome!</Text>

      <TextInput
        className="mb-4 rounded-xl border border-gray-300 px-4 py-3 text-base"
        placeholder="email"
        autoCapitalize="none"
        value={email}
        onChangeText={setEmail}
      />
      <TextInput
        className="mb-4 rounded-xl border border-gray-300 px-4 py-3 text-base"
        placeholder="Password"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      {error ? <Text className="mb-4 text-red-500">{error}</Text> : null}

      <YGroup verticalAlign={"middle"} gap={2}>
        <Pressable
          className="items-center rounded-xl bg-blue-600 py-4 active:bg-blue-700"
          onPress={handleLogin}
          disabled={isLoading}
        >
          {isLoading ? (
            <ActivityIndicator color={"white"} />
          ) : (
            <Text className="font-bold text-white">Login</Text>
          )}
        </Pressable>
        <Pressable
          className="items-center rounded-xl bg-green-600 py-4 active:bg-green-700"
          onPress={() => {
            router.navigate("/sign-up");
          }}
        >
          <Text className="font-bold text-white">Sign Up</Text>
        </Pressable>
      </YGroup>
    </SafeAreaView>
  );
}
