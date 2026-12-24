import { Text, TouchableOpacity, View } from "react-native";
import { KeyboardAwareScrollView } from "react-native-keyboard-controller";

import { Button, ButtonText, ButtonSpinner } from "@/components/ui/button";
import Header from "@/components/common/header";
import NoInternet from "@/components/common/no-internet";
import useOnboardingCategoryInfo from "@/hooks/onboarding/use-category-info";
import { useNetInfo } from "@/contexts/net-info-provider";
import OnboardingCategoryBox from "@/components/onboarding/category-box";
import NewCategoryModal from "@/components/category/category-modal";
import { CATEGORY_TYPE_OPTIONS } from "@/utils/lib/config-helpers/category";

const OnboardingCategoryInfo = () => {
  const { isConnected } = useNetInfo();
  const {
    control,
    handleCategorySubmit,
    isCategoriesLoading,
    handleCreateCategory,
    handleDeleteCategory,
    handleActivateCategory,
    handleDeactivateCategory,
    handleResetTitle,
    isSubmitting,
    sortedCategoryOptions,
    categoryType,
    isModalOpen,
    setIsModalOpen,
    selectedIcon,
    setSelectedIcon,
    handleSubmit,
    handleTypeChange,
    handleCloseModal,
    canCreateCategory,
    canDeactivateOrDelete,
    selectedCount,
    maxTotal,
  } = useOnboardingCategoryInfo();

  return (
    <>
      <View className="flex-1 bg-white px-4">
        <Header title="Category Information" />
        <KeyboardAwareScrollView
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={{ flexGrow: 1, paddingBottom: 20 }}
          showsVerticalScrollIndicator={false}
        >
          <View className="mb-4 flex flex-row items-center justify-between rounded-full bg-gray-100">
            {CATEGORY_TYPE_OPTIONS.map(option => (
              <TouchableOpacity
                key={option.value}
                className={`flex ${
                  categoryType === option.value
                    ? "flex-[1.2] bg-primary-600"
                    : "flex-1"
                } items-center justify-center rounded-full p-3`}
                onPress={() => handleTypeChange(option.value)}
              >
                <Text
                  className={`${
                    categoryType === option.value
                      ? "font-medium text-white"
                      : "text-typography-400"
                  }`}
                >
                  {option.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
          <OnboardingCategoryBox
            isLoading={isCategoriesLoading}
            categoryOptions={sortedCategoryOptions}
            handleActivateCategory={handleActivateCategory}
            handleDeactivateCategory={handleDeactivateCategory}
            handleDeleteCategory={handleDeleteCategory}
            handleAddCategory={() => setIsModalOpen(true)}
            canDeactivateOrDelete={canDeactivateOrDelete}
            canCreateCategory={canCreateCategory}
            selectedCount={selectedCount}
            maxTotal={maxTotal}
          />
        </KeyboardAwareScrollView>
        <View className="flex w-full items-center justify-center">
          <Button
            onPress={() => handleSubmit()}
            variant="solid"
            size="xl"
            className="w-[75%] rounded-full bg-primary-600"
            disabled={!isConnected || isSubmitting}
          >
            {isSubmitting && <ButtonSpinner className="text-white" />}
            <ButtonText size="md">
              {isSubmitting ? "Submitting" : "Continue"}
            </ButtonText>
          </Button>
        </View>
      </View>
      {!isConnected && <NoInternet />}
      {isModalOpen && (
        <NewCategoryModal
          control={control}
          name="title"
          selectedIcon={selectedIcon}
          onSelectIcon={setSelectedIcon}
          isOpen={isModalOpen}
          handleCloseModal={handleCloseModal}
          handleCreateCategory={handleCategorySubmit(handleCreateCategory)}
          handleResetTitle={handleResetTitle}
        />
      )}
    </>
  );
};

export default OnboardingCategoryInfo;
