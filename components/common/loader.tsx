import { ActivityIndicatorProps } from "react-native";

import { Spinner } from "@/components/ui/spinner";

export const Loader = ({
  size = "large",
  className,
}: {
  size?: ActivityIndicatorProps["size"];
  className?: string;
}) => {
  return <Spinner size={size} className={`text-white ${className}`} />;
};
