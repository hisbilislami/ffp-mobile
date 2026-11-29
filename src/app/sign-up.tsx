import { useEffect, useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  Button,
  Field,
  Form,
  Input,
  Paragraph,
  Spinner,
  Text,
  YStack,
} from "tamagui";

const SignUpPage = () => {
  const [status, setStatus] = useState<"idle" | "submitting">("idle");

  useEffect(() => {
    if (status !== "submitting") {
      return;
    }
    const timer = setTimeout(() => setStatus("idle"), 1200);
    return () => clearTimeout(timer);
  }, [status]);

  return (
    <SafeAreaView className="flex-1 justify-center px-6">
      <Text>Sign up</Text>
      <Form
        gap="4"
        borderWidth={1}
        rounded="7"
        bg="color-2"
        borderColor="border-color"
        p="6"
        boxShadow="0 2px 3px rgba(0, 0, 0, 0.06), 0 14px 30px rgba(0, 0, 0, 0.10), 0 36px 72px rgba(0, 0, 0, 0.12)"
        onSubmit={() => setStatus("submitting")}
      >
        <Field name="email" gap="2">
          <Field.Label color="color-11" fontWeight="500">
            Email
          </Field.Label>
          <Input type="email" placeholder="ada@example.com" required />
          <Field.Description color="blue-600" fontSize="2">
            Form collects this value by field name.
          </Field.Description>
          <Field.Error color={"red-600"} fontSize="2" />
        </Field>

        <Form.Trigger asChild disabled={status !== "idle"}>
          <Button
            self="flex-end"
            px="5"
            rounded="5"
            bg="color-11 hover:color-10"
            color="color-1"
            fontSize="2"
            fontWeight="500"
          >
            Submit
          </Button>
        </Form.Trigger>

        <YStack items="center" justify="center">
          {status === "submitting" ? (
            <Spinner size="small" />
          ) : (
            <Paragraph color="color-9" size="2">
              Ready
            </Paragraph>
          )}
        </YStack>
      </Form>
    </SafeAreaView>
  );
};

export default SignUpPage;
