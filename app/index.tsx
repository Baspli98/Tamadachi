import { Link, Redirect } from "expo-router";
import { View } from "react-native";

export default function Index() {
  // <TODO>Firebase Authentication if user is already logged in, if so send to Home, otherwise boot init welcome</TODO>
  return <Redirect href="./(init)/welcome" />;
}
