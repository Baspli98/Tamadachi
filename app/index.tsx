import { Link, Redirect } from "expo-router";
import { View } from "react-native";

export default function Index() {
  // <TODO>Firebase Authentication if user is already logged in, if so send to HomeFinal</TODO>
  return <Redirect href="/Home" />;
}
