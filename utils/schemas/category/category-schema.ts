import { z } from "zod";

const categoryNameSchema = z
  .string()
  .trim()
  .min(1, { message: "Category name is required" })
  .min(2, { message: "Category name must be at least 2 characters" })
  .max(255, { message: "Category name must be at most 255 characters" });

const categorySchema = z.object({
  title: categoryNameSchema,
});

type CategoryType = z.infer<typeof categorySchema>;

const defaultCategoryValues: CategoryType = {
  title: "",
};

export { categorySchema, CategoryType, defaultCategoryValues };
