import { useMemo, useState } from "react";
import { useRouter } from "expo-router";

import axiosInstance from "@/utils/lib/axios";
import { CategoryTypeEnum } from "@/utils/enum/category-type-enum";
import { useHaptics } from "@/utils/lib/haptics";
import { useShowToast } from "@/utils/lib/show-toast";
import { getErrorMessage } from "@/utils/lib/error-helper";
import { CategoryIconName } from "@/constants/category-icons/registry";
import { CATEGORY_LIMITS } from "@/utils/lib/config-helpers/category";
import { useCategories } from "../category/use-categories";

const useOnboardingCategoryInfo = () => {
  const router = useRouter();
  const showToast = useShowToast();
  const { notificationHaptics } = useHaptics();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedIcon, setSelectedIcon] = useState<CategoryIconName | null>(
    null,
  );
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [categoryType, setCategoryType] = useState<CategoryTypeEnum>(
    CategoryTypeEnum.EXPENSE,
  );

  const {
    control,
    handleSubmit: handleCategorySubmit,
    categories,
    isCategoriesLoading,
    handleCreateCategory,
    handleActivateCategory,
    handleDeactivateCategory,
    handleDeleteCategory,
    handleResetTitle,
  } = useCategories({
    categoryType,
    selectedIcon,
    onCreated: () => {
      setSelectedIcon(null);
      setIsModalOpen(false);
    },
  });

  const config = CATEGORY_LIMITS[categoryType];
  const currentOptions = categories.filter(
    category => category.categoryType === categoryType,
  );

  const selectedCount = useMemo(
    () => currentOptions.filter(category => category.active).length,
    [currentOptions],
  );
  const canDeactivateOrDelete = selectedCount > config.minActive;
  const canCreateCategory = currentOptions.length < config.maxTotal;

  const handleTypeChange = (type: CategoryTypeEnum) => {
    setCategoryType(type);
  };

  const handleCloseModal = () => {
    setSelectedIcon(null);
    setIsModalOpen(false);
    handleResetTitle();
  };

  const sortedCategoryOptions = useMemo(() => {
    return [...currentOptions].sort(
      (a, b) => Number(b.active) - Number(a.active),
    );
  }, [currentOptions]);

  const handleSubmit = async () => {
    const payload = {
      categoriesInfo: categories.map(category => ({
        id: category.id,
        active: category.active,
      })),
    };

    try {
      setIsSubmitting(true);
      const { data } = await axiosInstance.post(
        "/onboarding/categories-info",
        payload,
      );
      showToast({
        title: data.message,
        type: "success",
      });
      notificationHaptics("success");
      router.replace("/(tabs)/home");
    } catch (error: any) {
      console.log("error", getErrorMessage(error));
      showToast({
        title: getErrorMessage(error),
        type: "error",
      });
      notificationHaptics("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    control,
    handleCategorySubmit,
    isCategoriesLoading,
    handleCreateCategory,
    handleActivateCategory,
    handleDeactivateCategory,
    handleDeleteCategory,
    handleResetTitle,
    isSubmitting,
    isModalOpen,
    setIsModalOpen,
    categoryType,
    sortedCategoryOptions,
    selectedIcon,
    setSelectedIcon,
    handleSubmit,
    handleTypeChange,
    handleCloseModal,
    canDeactivateOrDelete,
    canCreateCategory,
    totalCount: currentOptions.length,
    maxTotal: config.maxTotal,
  };
};

export default useOnboardingCategoryInfo;
