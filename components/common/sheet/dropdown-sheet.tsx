import { useCallback, useEffect, useMemo, useState } from "react";
import {
  BackHandler,
  Keyboard,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import BottomSheet, {
  BottomSheetBackdrop,
  BottomSheetBackdropProps,
} from "@gorhom/bottom-sheet";
import { FlashList } from "@shopify/flash-list";
import { useNavigation } from "expo-router";

import {
  Radio,
  RadioGroup,
  RadioIcon,
  RadioIndicator,
  RadioLabel,
} from "@/components/ui/radio";
import { Input, InputField, InputIcon, InputSlot } from "@/components/ui/input";
import { CircleIcon, CloseIcon, Icon, SearchIcon } from "@/components/ui/icon";
import { Loader } from "@/components/common/loader";
import { DropdownOption, DropdownSheetProps } from "@/utils/lib/types";

const DropdownSheet = <T,>({
  title,
  bottomSheetRef,
  options = [],
  snapPointsList = ["25%", "50%", "75%"],
  selectedValue,
  onSelect,
  searchEnabled = false,
  isLoading = false,
}: DropdownSheetProps<T>) => {
  const snapPoints = useMemo(() => snapPointsList, [snapPointsList]);

  const navigation = useNavigation();
  const [search, setSearch] = useState("");
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    navigation.setOptions({ gestureEnabled: false });
    const subscription = BackHandler.addEventListener(
      "hardwareBackPress",
      () => {
        bottomSheetRef.current?.close();
        return true;
      },
    );
    return () => {
      subscription.remove();
      navigation.setOptions({ gestureEnabled: true });
    };
  }, [isOpen, navigation, bottomSheetRef]);

  const renderBackdrop = useCallback(
    (props: BottomSheetBackdropProps) => (
      <BottomSheetBackdrop
        {...props}
        appearsOnIndex={0}
        disappearsOnIndex={-1}
      />
    ),
    [],
  );

  const handleOptionSelect = useCallback(
    (value: T) => {
      onSelect(value);
      bottomSheetRef.current?.close();
      if (Keyboard.isVisible()) Keyboard.dismiss();
      setSearch("");
    },
    [onSelect, bottomSheetRef, setSearch],
  );

  const filteredOptions = useMemo(() => {
    if (!search || search.trim() === "") {
      return options;
    }
    const searchLower = search.toLowerCase();
    return options.filter(option =>
      option.label.toLowerCase().includes(searchLower),
    );
  }, [options, search]);

  return (
    <BottomSheet
      ref={bottomSheetRef}
      index={-1}
      onChange={index => setIsOpen(index >= 0)}
      snapPoints={snapPoints}
      backdropComponent={renderBackdrop}
      keyboardBehavior="interactive"
      keyboardBlurBehavior="restore"
      enablePanDownToClose={true}
      enableDynamicSizing={false}
      enableContentPanningGesture={false}
      backgroundComponent={() => null}
      handleStyle={{ display: "none" }}
    >
      <View className="flex-1 overflow-hidden rounded-t-3xl bg-white pt-1">
        <View className="flex-1 px-4">
          {/* Header */}
          <View className="flex-row items-center justify-between py-4">
            <Text className="flex-1 text-xl font-medium">{title}</Text>
            <TouchableOpacity
              onPress={() => bottomSheetRef.current?.close()}
              hitSlop={8}
              className="size-8 items-center justify-center rounded-full bg-background-200/80"
            >
              <Icon as={CloseIcon} size="md" className="text-typography-600" />
            </TouchableOpacity>
          </View>

          {/* Search */}
          {searchEnabled && (
            <Input className="mb-1 mt-2 h-14 rounded-lg border border-outline-100">
              <InputSlot>
                <InputIcon as={SearchIcon} size="sm" className="left-2" />
              </InputSlot>
              <InputField
                value={search}
                onChangeText={setSearch}
                placeholder="Search"
                className="px-4"
              />
              {search.length > 0 && (
                <InputSlot>
                  <TouchableOpacity onPress={() => setSearch("")}>
                    <InputIcon as={CloseIcon} size="sm" className="right-2" />
                  </TouchableOpacity>
                </InputSlot>
              )}
            </Input>
          )}
          {isLoading ? (
            <Loader />
          ) : (
            <ScrollView
              className="mt-4 flex-1"
              showsVerticalScrollIndicator={false}
            >
              <RadioGroup>
                <FlashList<DropdownOption>
                  data={filteredOptions}
                  keyExtractor={item => String(item.value)}
                  extraData={selectedValue}
                  showsVerticalScrollIndicator={false}
                  keyboardShouldPersistTaps="handled"
                  renderItem={({ item }) => {
                    const isSelected = selectedValue === item.value;
                    return (
                      <View
                        className={`mb-4 flex-row items-center rounded-xl ${isSelected ? "border border-primary-200 bg-primary-50" : "border border-outline-50/70"} `}
                      >
                        <Radio
                          value={String(item.value)}
                          data-checked={isSelected}
                          onPress={() => handleOptionSelect(item.value as T)}
                          size="md"
                          className="gap-3 p-4"
                        >
                          <RadioIndicator data-checked={isSelected}>
                            <RadioIcon as={CircleIcon} />
                          </RadioIndicator>
                          <RadioLabel
                            data-checked={isSelected}
                            className={`flex-1 text-base ${isSelected && "font-medium"}`}
                          >
                            {item.label}
                          </RadioLabel>
                        </Radio>
                      </View>
                    );
                  }}
                  ListEmptyComponent={() => {
                    return (
                      <Text className="text-center text-base text-typography-400">
                        No options found
                      </Text>
                    );
                  }}
                />
              </RadioGroup>
            </ScrollView>
          )}
        </View>
      </View>
    </BottomSheet>
  );
};

export default DropdownSheet;
