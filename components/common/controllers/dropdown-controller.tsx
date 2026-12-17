import { useState } from "react";
import { Controller } from "react-hook-form";
import { Keyboard, Pressable, Text, View } from "react-native";

import {
  FormControl,
  FormControlError,
  FormControlErrorIcon,
  FormControlErrorText,
  FormControlLabel,
  FormControlLabelAstrick,
  FormControlLabelText,
} from "@/components/ui/form-control";
import {
  AlertCircleIcon,
  ChevronDownIcon,
  ChevronUpIcon,
} from "@/components/ui/icon";
import { Input, InputIcon } from "@/components/ui/input";
import { cn } from "@/utils/lib/cn";
import { useHaptics } from "@/utils/lib/haptics";
import { DropdownControllerProps } from "@/utils/lib/types";

const DropdownController = <T extends Record<string, any>>({
  control,
  name,
  label,
  placeholder,
  isMandatory = true,
  isDisabled,
  className,
  bottomSheetRef,
  options,
}: DropdownControllerProps<T>) => {
  const [isPressed, setIsPressed] = useState(false);
  const { impactHaptics } = useHaptics();

  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => {
        const selectedOption = options?.find(
          option => option.value === field.value,
        );
        return (
          <FormControl isInvalid={!!fieldState.error}>
            <FormControlLabel>
              <FormControlLabelText>{label}</FormControlLabelText>
              {isMandatory && (
                <FormControlLabelAstrick className="text-red-500">
                  {" *"}
                </FormControlLabelAstrick>
              )}
            </FormControlLabel>
            <View className="relative">
              <Input
                isReadOnly
                isDisabled={isDisabled}
                className={cn("h-14 rounded-lg", className)}
              >
                <Text
                  numberOfLines={1}
                  ellipsizeMode="tail"
                  className={`flex-1 pl-4 pr-10 text-base ${selectedOption ? "text-typography-900" : "text-typography-500"}`}
                >
                  {selectedOption ? selectedOption.label : placeholder}
                </Text>
                <View
                  className="absolute right-2"
                  style={{ opacity: isPressed ? 0.5 : 1 }}
                >
                  <InputIcon
                    as={isPressed ? ChevronUpIcon : ChevronDownIcon}
                    size="sm"
                  />
                </View>
              </Input>

              <Pressable
                onPress={() => {
                  Keyboard.dismiss();
                  impactHaptics("light");
                  bottomSheetRef.current?.expand();
                }}
                onPressIn={() => {
                  setIsPressed(true);
                }}
                onPressOut={() => {
                  setIsPressed(false);
                }}
                disabled={isDisabled}
                className="absolute bottom-0 left-0 right-0 top-0"
              />
            </View>

            {fieldState.error && (
              <FormControlError className="flex flex-row items-center gap-2">
                <FormControlErrorIcon as={AlertCircleIcon} size="sm" />
                <FormControlErrorText>
                  {fieldState.error?.message}
                </FormControlErrorText>
              </FormControlError>
            )}
          </FormControl>
        );
      }}
    />
  );
};

export default DropdownController;
