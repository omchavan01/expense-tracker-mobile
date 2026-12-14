import React, { useState } from "react";
import { View, TouchableOpacity, Text } from "react-native";
import { KeyboardAwareScrollView } from "react-native-keyboard-controller";

import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
} from "@/components/ui/modal";
import { Heading } from "@/components/ui/heading";
import { Button, ButtonText } from "@/components/ui/button";
import { CATEGORY_TYPE_OPTIONS } from "@/hooks/onboarding/use-category-info";
import { CategoryType } from "@/utils/lib/types";

const AddTransactionModal = ({
  showModal,
  setShowModal,
}: {
  showModal: boolean;
  setShowModal: (showModal: boolean) => void;
}) => {
  const [transactionType, setTransactionType] = useState<CategoryType>();

  return (
    <Modal
      isOpen={showModal}
      onClose={() => {
        setShowModal(false);
      }}
      size="full"
    >
      <ModalContent className="my-10 h-full w-full border-0 bg-background-0">
        <ModalHeader>
          <Heading size="xl" className="text-primary-600">
            Add Transaction
          </Heading>
        </ModalHeader>
        <ModalBody>
          <KeyboardAwareScrollView>
            <View className="bg- mb-4 flex flex-row items-center justify-between rounded-full">
              {CATEGORY_TYPE_OPTIONS.map(option => (
                <TouchableOpacity
                  key={option.value}
                  className={`flex ${
                    transactionType === option.value
                      ? "flex-[1.2] bg-primary-600"
                      : "flex-1"
                  } items-center justify-center rounded-full p-3`}
                  onPress={() => {
                    setTransactionType(option.value);
                  }}
                >
                  <Text
                    className={`${
                      transactionType === option.value
                        ? "font-medium text-white"
                        : "text-typography-400"
                    }`}
                  >
                    {option.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </KeyboardAwareScrollView>
        </ModalBody>
        <ModalFooter className="flex items-center justify-between">
          <Button
            onPress={() => setShowModal(false)}
            variant="solid"
            size="xl"
            className="w-[45%] rounded-full bg-background-200"
          >
            <ButtonText className="text-md text-typography-800 dark:text-typography-50">
              Cancel
            </ButtonText>
          </Button>
          <Button
            onPress={() => setShowModal(false)}
            variant="solid"
            size="xl"
            className="w-[45%] rounded-full bg-primary-600"
          >
            <ButtonText className="text-md">Save</ButtonText>
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
};

export default AddTransactionModal;
