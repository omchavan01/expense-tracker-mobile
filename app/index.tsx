import { Redirect } from "expo-router";

import { useAuth } from "@/contexts/auth-provider";
import { Loader } from "@/components/common/loader";

export default function Index() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <Loader className="flex-1 items-center justify-center text-primary-950" />
    );
  }

  return <Redirect href={user?.isAuthenticated ? "/(tabs)/home" : "/(auth)"} />;
}
