import { z } from "zod";

import {
  firstNameSchema,
  lastNameSchema,
  currencySchema,
  currentBalanceSchema,
} from "./form-schema";

const onboardingBasicInfoSchema = z.object({
  firstName: firstNameSchema,
  lastName: lastNameSchema,
  currencyCode: currencySchema,
  currentBalance: currentBalanceSchema,
});

type OnboardingBasicInfoType = z.infer<typeof onboardingBasicInfoSchema>;

const defaultOnboardingBasicInfoValues: OnboardingBasicInfoType = {
  firstName: "",
  lastName: "",
  currencyCode: "",
  currentBalance: "",
};

export {
  onboardingBasicInfoSchema,
  OnboardingBasicInfoType,
  defaultOnboardingBasicInfoValues,
};
