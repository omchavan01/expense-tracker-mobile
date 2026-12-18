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
  canUnselectOrDelete,
  canSelectMore,
  onSelect,
  onUnselect,
  onDelete,
}: CategoryPillProps) => {
  const isLocked = !category.isSelected && !canSelectMore;
  const canDelete = !category.isSelected || canUnselectOrDelete;

  const styleSet = getPillStyle(PILL_COLORS[index % PILL_COLORS.length]);
  const { pillClass, textClass, iconClass } = getPillClasses(
    styleSet,
    category.isSelected,
  );

  const handleToggle = () => {
    if (category.isSelected) onUnselect(category);
    else onSelect(category);
  };

  return (
    <TouchableOpacity
      onPress={handleToggle}
      activeOpacity={0.7}
      className={`flex-row items-center justify-center gap-2 rounded-full px-2 py-1.5 ${pillClass}`}
    >
      <View
        className={`flex-row items-center gap-2 ${isLocked && "opacity-60"}`}
      >
        <Icon
          as={getCategoryIcon(category.icon)}
          size="md"
          className={category.isSelected ? iconClass : "text-typography-500"}
        />
        <Text className={`text-base ${textClass}`}>{category.label}</Text>
      </View>
      <TouchableOpacity
        onPress={() => onDelete(category)}
        hitSlop={8}
        className={!canDelete ? "opacity-60" : ""}
        activeOpacity={0.7}
      >
        <Icon
          as={CloseIcon}
          size="sm"
          className={category.isSelected ? iconClass : "text-typography-500"}
        />
      </TouchableOpacity>
    </TouchableOpacity>
  );
};

const OnboardingCategoryBox = ({
  categoryOptions,
  handleDeleteCategory,
  handleSelectCategory,
  handleUnselectCategory,
  handleAddCategory,
  canUnselectOrDelete,
  canSelectMore,
  canCreateCategory,
  selectedCount,
  maxSelected,
}: OnboardingCategoryBoxProps) => {
  return (
    <View className="shadow-xs w-full flex-1 rounded-xl border border-outline-50/30 bg-background-50 p-3">
      <View className="mb-6 flex-row items-center justify-between">
        <Text className="text-xl font-bold text-typography-900">
          {selectedCount}
          <Text className="text-sm font-medium text-typography-500">
            {` / ${maxSelected}`}
          </Text>
          <Text className="text-sm font-normal text-typography-500">
            {"  selected"}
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
            canUnselectOrDelete={canUnselectOrDelete}
            canSelectMore={canSelectMore}
            onSelect={handleSelectCategory}
            onUnselect={handleUnselectCategory}
            onDelete={handleDeleteCategory}
          />
        ))}
      </ScrollView>
    </View>
  );
};

export default OnboardingCategoryBox;
