import { ScrollView, Text, TouchableOpacity, View } from "react-native";

import { Button, ButtonIcon, ButtonText } from "@/components/ui/button";
import { Icon, AddIcon, CloseIcon } from "@/components/ui/icon";
import { getCategoryIcon } from "@/constants/category-icons/registry";
import { PILL_COLORS } from "@/constants/category-icons/pill-colors";
import {
  OnboardingCategoryBoxProps,
  CategoryPillProps,
  PillStyleSet,
} from "@/utils/lib/types";
import { Loader } from "../common/loader";

const getPillStyle = (color: string): PillStyleSet => ({
  pillSelected: `bg-${color}-100 border border-${color}-600`,
  pillUnselected: "bg-white border border-outline-50/50",
  textSelected: `text-${color}-800 font-medium`,
  textUnselected: "text-typography-600",
  iconSelected: `text-${color}-700`,
});

const getPillClasses = (styleSet: PillStyleSet, isSelected: boolean) => {
  return {
    pillClass: isSelected ? styleSet.pillSelected : styleSet.pillUnselected,
    textClass: isSelected ? styleSet.textSelected : styleSet.textUnselected,
    iconClass: styleSet.iconSelected,
  };
};

const CategoryPill = ({
  category,
  index,
  canDeactivateOrDelete,
  handleActivateCategory,
  handleDeactivateCategory,
  handleDeleteCategory,
}: CategoryPillProps) => {
  const canDelete = !category.active || canDeactivateOrDelete;

  const styleSet = getPillStyle(PILL_COLORS[index % PILL_COLORS.length]);
  const { pillClass, textClass, iconClass } = getPillClasses(
    styleSet,
    category.active,
  );

  const handleToggle = () => {
    if (category.active) handleDeactivateCategory(category.id);
    else handleActivateCategory(category.id);
  };

  return (
    <TouchableOpacity
      onPress={handleToggle}
      activeOpacity={0.7}
      className={`flex-row items-center justify-center gap-2 rounded-full px-2 py-1.5 ${pillClass}`}
    >
      <View className={"flex-row items-center gap-2"}>
        <Icon
          as={getCategoryIcon(category.icon)}
          size="md"
          className={category.active ? iconClass : "text-typography-500"}
        />
        <Text className={`text-base ${textClass}`}>{category.title}</Text>
      </View>
      <TouchableOpacity
        onPress={() => handleDeleteCategory(category.id)}
        hitSlop={8}
        className={!canDelete ? "opacity-60" : ""}
        activeOpacity={0.7}
      >
        <Icon
          as={CloseIcon}
          size="sm"
          className={category.active ? iconClass : "text-typography-500"}
        />
      </TouchableOpacity>
    </TouchableOpacity>
  );
};

const OnboardingCategoryBox = ({
  isLoading,
  categoryOptions,
  handleActivateCategory,
  handleDeactivateCategory,
  handleDeleteCategory,
  handleAddCategory,
  canDeactivateOrDelete,
  canCreateCategory,
  selectedCount,
  maxTotal,
}: OnboardingCategoryBoxProps) => {
  return (
    <View className="shadow-xs w-full flex-1 rounded-xl border border-outline-50/30 bg-background-50 p-3">
      {isLoading ? (
        <Loader />
      ) : (
        <>
          <View className="mb-6 flex-row items-center justify-between">
            <Text className="text-xl font-bold text-typography-900">
              {selectedCount}
              <Text className="text-sm font-medium text-typography-500">
                {` / ${maxTotal}`}
              </Text>
              <Text className="text-sm font-normal text-typography-500">
                {"  active"}
              </Text>
            </Text>
            <Button
              variant="outline"
              size="sm"
              className="rounded-full border border-primary-600 bg-white disabled:opacity-60"
              onPress={handleAddCategory}
              disabled={!canCreateCategory}
            >
              <ButtonIcon as={AddIcon} />
              <ButtonText>Add</ButtonText>
            </Button>
          </View>
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{
              flexDirection: "row",
              flexWrap: "wrap",
              gap: 10,
            }}
            className="flex-1"
          >
            {categoryOptions.map((category, index) => (
              <CategoryPill
                key={category.value}
                category={category}
                index={index}
                canDeactivateOrDelete={canDeactivateOrDelete}
                handleActivateCategory={handleActivateCategory}
                handleDeactivateCategory={handleDeactivateCategory}
                handleDeleteCategory={handleDeleteCategory}
              />
            ))}
          </ScrollView>
        </>
      )}
    </View>
  );
};

export default OnboardingCategoryBox;
