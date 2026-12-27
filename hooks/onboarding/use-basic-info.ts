import { useCallback } from "react";
import { useQuery } from "@tanstack/react-query";
import { useRouter } from "expo-router";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import axiosInstance from "@/utils/lib/axios";
import {
  defaultOnboardingBasicInfoValues,
  onboardingBasicInfoSchema,
  OnboardingBasicInfoType,
} from "@/utils/schemas/onboarding/onboarding-schema";
import { stripAmount, formatAmount } from "@/utils/lib/formatter";
import { useHaptics } from "@/utils/lib/haptics";
import { useShowToast } from "@/utils/lib/show-toast";
import { getErrorMessage } from "@/utils/lib/error-helper";
import { Currency, CurrencyOption } from "@/utils/lib/types";

const useOnboardingBasicInfo = () => {
  const router = useRouter();
  const showToast = useShowToast();
  const { notificationHaptics } = useHaptics();
  const {
    control,
    setValue,
    getValues,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm<OnboardingBasicInfoType>({
    resolver: zodResolver(onboardingBasicInfoSchema),
    defaultValues: defaultOnboardingBasicInfoValues,
  });

  const currencyCodeValue = useWatch({ control, name: "currencyCode" });

  const getCurrencyDetails = async () => {
    try {
      const { data } = await axiosInstance.get("/metadata/currencies");
      return data.result.map((item: Currency) => ({
        label: item.name,
        value: item.code,
        locale: item.locale,
      }));
    } catch (error) {
      console.log(error);
      return null;
    }
  };

  const { data: currencyOptions, isLoading: isCurrencyOptionsLoading } =
    useQuery({
      queryKey: ["currencyOptions"],
      queryFn: getCurrencyDetails,
    });

  const handleCurrentBalanceBlur = useCallback(() => {
    const balance = Number(stripAmount(getValues("currentBalance")));
    const currencyCode = getValues("currencyCode");

    const locale = currencyOptions?.find(
      (option: CurrencyOption) => option.value === currencyCode,
    )?.locale;

    setValue("currentBalance", formatAmount(balance, locale));
  }, [getValues, setValue, currencyOptions]);

  const handleCurrencySelect = useCallback(
    (value: string) => {
      setValue("currencyCode", value);
      handleCurrentBalanceBlur();
    },
    [setValue, handleCurrentBalanceBlur],
  );

  const onSubmit = async (payload: OnboardingBasicInfoType) => {
    const formattedPayload = {
      basicInfo: payload,
    };
    try {
      const { data } = await axiosInstance.post(
        "/onboarding/basic-info",
        formattedPayload,
      );
      showToast({
        title: data.message,
        type: "success",
      });
      router.replace({
        pathname: "/(onboarding)",
        params: { onboardingStep: String(data.result.onboardingStep) },
      });
    } catch (error: any) {
      console.log(getErrorMessage(error), "error");
      showToast({
        title: getErrorMessage(error),
        type: "error",
      });
      notificationHaptics("error");
    }
  };

  return {
    control,
    currencyCodeValue,
    handleCurrencySelect,
    handleCurrentBalanceBlur,
    handleSubmit,
    onSubmit,
    isSubmitting,
    currencyOptions,
    isCurrencyOptionsLoading,
  };
};

export default useOnboardingBasicInfo;
