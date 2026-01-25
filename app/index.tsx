import { useRootNavigationState, Redirect, router } from "expo-router";
import { getAuth } from "firebase/auth";

export default function Index() {
  const rootNavigationState = useRootNavigationState();

  if (!rootNavigationState?.key) return null;
  // <TODO>Firebase Authentication if user is already logged in, if so send to Home, otherwise boot init welcome</TODO>
  getAuth().onAuthStateChanged((user) => {
    
    if (!user) {
      console.log("Auth State Changed:", user);
      return router.replace("/welcome");
    } else if (user) {
      console.log("Auth State Changed:", user.email);
      return router.replace("/home");
    }
  });
}
