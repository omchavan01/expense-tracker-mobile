import { useMemo } from "react";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import { useWatch } from "react-hook-form";

import {
  Modal,
  ModalBackdrop,
  ModalContent,
  ModalHeader,
  ModalCloseButton,
  ModalBody,
  ModalFooter,
} from "@/components/ui/modal";
import { Button, ButtonText } from "@/components/ui/button";
import { Icon, CloseIcon } from "@/components/ui/icon";
import FormController from "@/components/common/controllers/form-controller";
import {
  CATEGORY_ICONS,
  CATEGORY_ICON_NAMES,
  CategoryIconName,
  DEFAULT_CATEGORY_ICON,
} from "@/constants/category-icons/registry";
import { suggestCategoryIcons } from "@/utils/lib/category-icon";
import { NewCategoryModalProps } from "@/utils/lib/types";

const TEXT = "text-typography-900 dark:text-typography-50";
const MUTED = "text-typography-500 dark:text-typography-400";

interface IconTileProps {
  name: CategoryIconName;
  isSelected: boolean;
  onSelect: (name: CategoryIconName) => void;
}

const IconTile = ({ name, isSelected, onSelect }: IconTileProps) => (
  <TouchableOpacity
    activeOpacity={0.7}
    onPress={() => onSelect(name)}
    className={`h-full w-full items-center justify-center rounded-xl ${
      isSelected
        ? "border-2 border-primary-600 bg-primary-50 dark:border-primary-500 dark:bg-primary-950"
        : "border border-outline-50 bg-background-0 dark:border-outline-100"
    }`}
  >
    <Icon
      as={CATEGORY_ICONS[name]}
      size="xl"
      className={
        isSelected
          ? "text-primary-800 dark:text-primary-200"
          : "text-typography-600 dark:text-typography-50"
      }
    />
  </TouchableOpacity>
);

const NewCategoryModal = <T extends Record<string, any>>({
  isOpen,
  control,
  name,
  selectedIcon,
  onSelectIcon,
  handleCreateCategory,
  handleCloseModal,
  handleClearCategoryName,
}: NewCategoryModalProps<T>) => {
  const categoryName = useWatch({ control, name });

  const suggested = useMemo(
    () => suggestCategoryIcons(categoryName),
    [categoryName],
  );
  const others = useMemo(
    () => CATEGORY_ICON_NAMES.filter(icon => !suggested.includes(icon)),
    [suggested],
  );

  const activeIcon = selectedIcon ?? suggested[0] ?? DEFAULT_CATEGORY_ICON;

  const renderTiles = (icons: CategoryIconName[]) => (
    <View className="flex-row flex-wrap">
      {icons.map(icon => (
        <View key={icon} className="h-14 w-1/5 p-1">
          <IconTile
            name={icon}
            isSelected={icon === activeIcon}
            onSelect={onSelectIcon}
          />
        </View>
      ))}
    </View>
  );

  return (
    <Modal isOpen={isOpen} onClose={handleCloseModal} size="lg">
      <ModalBackdrop />
      <ModalContent className="rounded-xl bg-background-0">
        <ModalHeader>
          <Text className={`text-lg font-semibold ${TEXT}`}>
            Create Category
          </Text>
          <ModalCloseButton>
            <Icon as={CloseIcon} size="xl" className={TEXT} />
          </ModalCloseButton>
        </ModalHeader>
        <ModalBody keyboardShouldPersistTaps="handled">
          <FormController
            control={control}
            name={name}
            placeholder="Enter category name"
            isMandatory={false}
            showIcon={!!categoryName.length}
            rightIcon={CloseIcon}
            onRightIconPress={handleClearCategoryName}
            inputProps={{
              className: `h-full flex-1 px-4 placeholder:text-typography-500 ${TEXT}`,
            }}
          />
          <Text className={`mb-1 mt-3 text-sm font-medium ${TEXT}`}>Icon</Text>
          <View className="h-60 overflow-hidden rounded-xl border border-outline-50 bg-background-50 p-2 dark:border-outline-100">
            <ScrollView
              nestedScrollEnabled
              keyboardShouldPersistTaps="handled"
              showsVerticalScrollIndicator={false}
            >
              {suggested.length > 0 && (
                <>
                  <Text className={`px-1 pb-1 text-xs font-semibold ${MUTED}`}>
                    Suggested
                  </Text>
                  {renderTiles(suggested)}
                  <View className="my-2 h-px flex-1 bg-outline-100 dark:bg-outline-200" />
                </>
              )}
              {renderTiles(others)}
            </ScrollView>
          </View>
        </ModalBody>
        <ModalFooter>
          <Button
            className="rounded-full bg-primary-600"
            onPress={handleCreateCategory}
          >
            <ButtonText size="md">Create Category</ButtonText>
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
};

export default NewCategoryModal;
