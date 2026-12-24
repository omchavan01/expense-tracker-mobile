import { CategoryTypeEnum } from "@/utils/enum/category-type-enum";
import {
  CategoryTypeOptions,
  FilterCategoryByTypeAndStatusProps,
} from "../types";

const CATEGORY_TYPE_OPTIONS: CategoryTypeOptions[] = [
  { label: "Expense", value: CategoryTypeEnum.EXPENSE },
  { label: "Income", value: CategoryTypeEnum.INCOME },
];

const CATEGORY_LIMITS = {
  [CategoryTypeEnum.EXPENSE]: {
    minActive: 5,
    maxTotal: 30,
  },
  [CategoryTypeEnum.INCOME]: {
    minActive: 1,
    maxTotal: 10,
  },
};

const filterCategoriesByTypeAndStatus = ({
  categories,
  categoryType,
  status,
}: FilterCategoryByTypeAndStatusProps) => {
  return categories.filter(
    category =>
      category.categoryType === categoryType &&
      (status === undefined || category.active === status),
  );
};

export {
  CATEGORY_TYPE_OPTIONS,
  CATEGORY_LIMITS,
  filterCategoriesByTypeAndStatus,
};
