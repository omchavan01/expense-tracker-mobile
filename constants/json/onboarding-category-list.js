import { TransactionEnum } from "@/utils/enum/transaction-enum";

export const onboardingExpenseCategoryList = [
  {
    label: "Groceries",
    value: "groceries",
    icon: "ShoppingCart",
    isSelected: true,
    categoryType: TransactionEnum.EXPENSE,
  },
  {
    label: "Restaurants & Dining",
    value: "restaurants-&-dining",
    icon: "Utensils",
    isSelected: true,
    categoryType: TransactionEnum.EXPENSE,
  },
  {
    label: "Transportation",
    value: "transportation",
    icon: "Bus",
    isSelected: true,
    categoryType: TransactionEnum.EXPENSE,
  },
  {
    label: "Rent & Housing",
    value: "rent-&-housing",
    icon: "House",
    isSelected: true,
    categoryType: TransactionEnum.EXPENSE,
  },
  {
    label: "Utilities",
    value: "utilities",
    icon: "Zap",
    isSelected: true,
    categoryType: TransactionEnum.EXPENSE,
  },
  {
    label: "Entertainment",
    value: "entertainment",
    icon: "Clapperboard",
    isSelected: false,
    categoryType: TransactionEnum.EXPENSE,
  },
  {
    label: "Travel",
    value: "travel",
    icon: "Plane",
    isSelected: false,
    categoryType: TransactionEnum.EXPENSE,
  },
  {
    label: "Healthcare",
    value: "healthcare",
    icon: "HeartPulse",
    isSelected: false,
    categoryType: TransactionEnum.EXPENSE,
  },
  {
    label: "Shopping",
    value: "shopping",
    icon: "ShoppingBag",
    isSelected: false,
    categoryType: TransactionEnum.EXPENSE,
  },
  {
    label: "Education",
    value: "education",
    icon: "GraduationCap",
    isSelected: false,
    categoryType: TransactionEnum.EXPENSE,
  },
];

export const onboardingIncomeCategoryList = [
  {
    label: "Salary",
    value: "salary",
    icon: "Briefcase",
    isSelected: true,
    categoryType: TransactionEnum.INCOME,
  },
  {
    label: "Freelancing",
    value: "freelancing",
    icon: "Laptop",
    isSelected: false,
    categoryType: TransactionEnum.INCOME,
  },
  {
    label: "Investments",
    value: "investments",
    icon: "TrendingUp",
    isSelected: false,
    categoryType: TransactionEnum.INCOME,
  },
  {
    label: "Rental Income",
    value: "rental-income",
    icon: "Building2",
    isSelected: false,
    categoryType: TransactionEnum.INCOME,
  },
];
