import { useState } from "react";
import { useQueryClient, useQuery } from "@tanstack/react-query";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { AxiosResponse } from "axios";

import axiosInstance from "@/utils/lib/axios";
import {
  CategoryType,
  categorySchema,
  defaultCategoryValues,
} from "@/utils/schemas/category/category-schema";
import { CategoryTypeEnum } from "@/utils/enum/category-type-enum";
import { useShowToast } from "@/utils/lib/show-toast";
import { getErrorMessage } from "@/utils/lib/error-helper";
import { pickCategoryIcon } from "@/utils/lib/category-icon";
import {
  CATEGORY_LIMITS,
  filterCategoriesByTypeAndStatus,
} from "@/utils/lib/config-helpers/category";
import { Category, UseCategoriesProps } from "@/utils/lib/types";

const CATEGORIES_QUERY_KEY = ["categories"];

export const useCategories = ({
  categoryType,
  selectedIcon,
  onCreated,
}: UseCategoriesProps) => {
  const queryClient = useQueryClient();
  const showToast = useShowToast();

  const [isSubmitting, setIsSubmitting] = useState(false);
  const { control, handleSubmit, reset, clearErrors } = useForm<CategoryType>({
    resolver: zodResolver(categorySchema),
    defaultValues: defaultCategoryValues,
  });

  const getCategories = async (): Promise<Category[]> => {
    try {
      const { data } = await axiosInstance.get("/users/categories");
      return data.result.categories;
    } catch (error) {
      console.log(getErrorMessage(error), "error");
      return [];
    }
  };

  const { data: categories = [], isLoading: isCategoriesLoading } = useQuery({
    queryKey: CATEGORIES_QUERY_KEY,
    queryFn: getCategories,
  });

  const handleCreateCategory = async ({ title }: CategoryType) => {
    if (isSubmitting || !checkMaxTotal(categoryType)) return;

    try {
      setIsSubmitting(true);
      const { data } = await axiosInstance.post("/users/categories", {
        title,
        icon: selectedIcon ?? pickCategoryIcon(title),
        categoryType,
      });
      showToast({ title: data.message, type: "success" });
      queryClient.invalidateQueries({ queryKey: CATEGORIES_QUERY_KEY });
      handleResetTitle();
      onCreated?.();
    } catch (error) {
      console.log(getErrorMessage(error));
      showToast({ title: getErrorMessage(error), type: "error" });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteCategory = (id: number, showToast: boolean) => {
    const category = categories.find(category => category.id === id);
    if (category && !checkMinActive(category, "delete")) return;

    return runCategoryAction({
      request: () => axiosInstance.delete(`/users/categories/${id}`),
      isToastShown: showToast,
    });
  };

  const handleActivateCategory = (id: number) =>
    runCategoryAction({
      request: () => axiosInstance.patch(`/users/categories/${id}/activate`),
      isToastShown: false,
    });

  const handleDeactivateCategory = (id: number) => {
    const category = categories.find(category => category.id === id);
    if (category && !checkMinActive(category, "deactivate")) return;

    return runCategoryAction({
      request: () => axiosInstance.patch(`/users/categories/${id}/deactivate`),
      isToastShown: false,
    });
  };

  const checkMaxTotal = (type: CategoryTypeEnum) => {
    const { maxTotal } = CATEGORY_LIMITS[type];
    const totalCount = filterCategoriesByTypeAndStatus({
      categories,
      categoryType: type,
    }).length;
    if (totalCount < maxTotal) return true;

    showToast({
      title: `You've reached the limit of ${maxTotal} ${type} categories`,
      description: "Delete one before you create another",
      type: "error",
    });
    return false;
  };

  const checkMinActive = (
    category: Category,
    action: "deactivate" | "delete",
  ) => {
    if (!category.active) return true;

    const { minActive } = CATEGORY_LIMITS[category.categoryType];
    const activeCount = filterCategoriesByTypeAndStatus({
      categories,
      categoryType: category.categoryType,
      status: true,
    }).length;
    if (activeCount > minActive) return true;

    showToast({
      title: `Keep at least ${minActive} active ${category.categoryType} categories`,
      description: `Activate another one before you ${action} this category`,
      type: "error",
    });
    return false;
  };

  const runCategoryAction = async ({
    request,
    isToastShown = true,
  }: {
    request: () => Promise<AxiosResponse>;
    isToastShown?: boolean;
  }) => {
    try {
      const { data } = await request();
      if (isToastShown) showToast({ title: data.message, type: "success" });
      queryClient.invalidateQueries({ queryKey: CATEGORIES_QUERY_KEY });
    } catch (error) {
      console.log(getErrorMessage(error), "error");
      showToast({ title: getErrorMessage(error), type: "error" });
    }
  };

  const handleResetTitle = () => {
    reset(defaultCategoryValues);
    clearErrors("title");
  };

  return {
    control,
    handleSubmit,
    isSubmitting,
    categories,
    isCategoriesLoading,
    handleCreateCategory,
    handleActivateCategory,
    handleDeactivateCategory,
    handleDeleteCategory,
    handleResetTitle,
  };
};
