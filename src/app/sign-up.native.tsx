import { SafeAreaView } from "react-native-safe-area-context";
import { Field, Form, Text } from "tamagui";
function __TamaguiNativeStyle211() { return __TamaguiNativeStyle211._ ?? (__TamaguiNativeStyle211._ = {}); } __TamaguiNativeStyle211();
const __TamaguiNativeText = require('react-native').Text;
const __TamaguiStableText211 = require('@tamagui/core')._withStableStyle(__TamaguiNativeText, (_theme, expressions) => [__TamaguiNativeStyle211._ ?? __TamaguiNativeStyle211(), { "color": _theme["color"]?.get() }], true, false);

const SignUpPage = () => {
  return (
    <SafeAreaView className="flex-1 justify-center px-6">
      <__TamaguiStableText211>Sign up</__TamaguiStableText211>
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
