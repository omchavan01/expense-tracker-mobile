import { ScrollView, Text, TouchableOpacity, View } from "react-native";

import { Button, ButtonIcon, ButtonText } from "@/components/ui/button";
import { Icon, AddIcon, CheckIcon, CloseIcon } from "@/components/ui/icon";
import {
  OnboardingCategoryBoxProps,
  CategoryPillProps,
  PillStyleSet,
  PillColorKey,
  PILL_COLOR_KEYS,
} from "@/utils/lib/types";

const PILL_STYLES: Record<PillColorKey, PillStyleSet> = {
  emerald: {
    pillSelected: "bg-emerald-100 border border-emerald-600",
    pillUnselected: "bg-white border border-outline-50/80",
    textSelected: "text-emerald-800 font-medium",
    textUnselected: "text-typography-600",
    iconSelected: "text-emerald-700",
    dot: "bg-emerald-500",
  },
  amber: {
    pillSelected: "bg-amber-100 border border-amber-600",
    pillUnselected: "bg-white border border-outline-50/80",
    textSelected: "text-amber-800 font-medium",
    textUnselected: "text-typography-600",
    iconSelected: "text-amber-700",
    dot: "bg-amber-500",
  },
  sky: {
    pillSelected: "bg-sky-100 border border-sky-600",
    pillUnselected: "bg-white border border-outline-50/80",
    textSelected: "text-sky-800 font-medium",
    textUnselected: "text-typography-600",
    iconSelected: "text-sky-700",
    dot: "bg-sky-500",
  },
  indigo: {
    pillSelected: "bg-indigo-100 border border-indigo-600",
    pillUnselected: "bg-white border border-outline-50/80",
    textSelected: "text-indigo-800 font-medium",
    textUnselected: "text-typography-600",
    iconSelected: "text-indigo-700",
    dot: "bg-indigo-500",
  },
  mauve: {
    pillSelected: "bg-pink-100 border border-pink-600",
    pillUnselected: "bg-white border border-outline-50/80",
    textSelected: "text-pink-800 font-medium",
    textUnselected: "text-typography-600",
    iconSelected: "text-pink-700",
    dot: "bg-pink-500",
  },
};

const COLOR_ORDER_PER_GROUP: readonly (readonly number[])[] = [
  [0, 1, 2, 3, 4],
  [2, 4, 1, 0, 3],
  [4, 3, 0, 2, 1],
  [1, 0, 3, 4, 2],
  [3, 2, 4, 1, 0],
];

const getPillColorKey = (index: number): PillColorKey => {
  const group = Math.floor(index / 5);
  const posInGroup = index % 5;
  const order = COLOR_ORDER_PER_GROUP[group % COLOR_ORDER_PER_GROUP.length];
  return PILL_COLOR_KEYS[order[posInGroup]];
};

const getPillClasses = (styleSet: PillStyleSet, isSelected: boolean) => {
  return {
    pillClass: isSelected ? styleSet.pillSelected : styleSet.pillUnselected,
    textClass: isSelected ? styleSet.textSelected : styleSet.textUnselected,
    iconClass: styleSet.iconSelected,
    dotClass: styleSet.dot,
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

  const colorKey = getPillColorKey(index);
  const styleSet = PILL_STYLES[colorKey];
  const { pillClass, textClass, iconClass, dotClass } = getPillClasses(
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
        {category.isSelected ? (
          <Icon as={CheckIcon} size="sm" className={iconClass} />
        ) : (
          <View className={`size-2.5 rounded-full ${dotClass}`} />
        )}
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
    <View className="shadow-xs max-h-[40vh] min-h-[350px] w-full flex-1 rounded-xl border border-outline-50 bg-background-50 p-3">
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
          <ButtonText>Add category</ButtonText>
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
