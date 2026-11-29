import "./_sign-up.css"
import { SafeAreaView } from "react-native-safe-area-context";
import { Field, Form, Text } from "tamagui";

const SignUpPage = () => {
  return (
    <SafeAreaView className="flex-1 justify-center px-6">
      <span className="is_Text _c-1996280471">Sign up</span>
      <Form onSubmit={(values) => console.log(values)}>
        <Field name="email" validationMode="onBlur">
          <Field.Label>Email</Field.Label>
          <EmailInput required />
          <Field.Description>Used for account recovery.</Field.Description>
          <Field.Error />
        </Field>

        <Form.Trigger />
      </Form>
    </SafeAreaView>
  );
};

export default SignUpPage;
