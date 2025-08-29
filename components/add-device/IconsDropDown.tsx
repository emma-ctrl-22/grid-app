import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Modal, FlatList, useColorScheme } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface IconMap {
  [key: string]: { name: string; icon: keyof typeof Ionicons.glyphMap };
}

interface IconDropdownProps {
  onIconSelect: (selectedIcon: keyof typeof Ionicons.glyphMap) => void; // Prop for passing selected icon to parent
}

const iconMap: IconMap = {
  Home: { name: 'Home', icon: 'home-outline' },
  Work: { name: 'Work', icon: 'briefcase-outline' },
  School: { name: 'School', icon: 'school-outline' },
  Gym: { name: 'Gym', icon: 'fitness-outline' },
  Office: { name: 'Office', icon: 'business-outline' },
  Shop: { name: 'Shop', icon: 'cart-outline' },
  Cafe: { name: 'Cafe', icon: 'cafe-outline' },
  Library: { name: 'Library', icon: 'book-outline' },
  Park: { name: 'Park', icon: 'leaf-outline' },
  Hospital: { name: 'Hospital', icon: 'medkit-outline' },
  Others: { name: 'Others...', icon: 'person-outline' },
};

const IconDropdown: React.FC<IconDropdownProps> = ({ onIconSelect }) => {
  const colorScheme = useColorScheme();
  const isDarkMode = colorScheme === 'dark';
  const borderColor = isDarkMode ? 'rgba(255, 255, 255, 0.30)' : 'rgba(0, 0, 0, 0.30)';
  const textColor = isDarkMode ? 'rgba(255, 255, 255, 0.50)' : 'rgba(0, 0, 0, 0.50)';

  const [selectedIcon, setSelectedIcon] = useState(iconMap['Others']);
  const [modalVisible, setModalVisible] = useState(false);

  const handleItemPress = (item: keyof typeof iconMap) => {
    setSelectedIcon(iconMap[item]);
    setModalVisible(false);
    onIconSelect(iconMap[item].icon); // Fixed icon selection
  };


  return (
    <View style={styles.inputContainer}>
      <TouchableOpacity
        style={[
          styles.dropdown,
          {
            borderColor: borderColor,
            paddingVertical: 16,
            paddingHorizontal: 15,
          },
        ]}
        onPress={() => setModalVisible(true)}
      >
        <Ionicons
          name={selectedIcon.icon}
          size={20}
          color={textColor}
          style={styles.icon}
        />
        <Text style={[styles.dropdownText, { color: textColor }]}>
          {selectedIcon.name}
        </Text>
        <Ionicons
          name="chevron-down-outline"
          size={20}
          color={textColor}
          style={styles.chevronIcon}
        />
      </TouchableOpacity>

      <Modal
        visible={modalVisible}
        transparent={true}
        onRequestClose={() => setModalVisible(false)}
      >
        <TouchableOpacity
          style={styles.modalOverlay}
          onPress={() => setModalVisible(false)}
        >
          <View style={[styles.modalContainer, { backgroundColor: isDarkMode ? '#333' : '#F6F6F6' }]}>
            <View style={styles.headerContainer}>
              <Text style={[styles.placeholderText, { color: textColor }]}>
                Select a place
              </Text>
              <TouchableOpacity
                style={styles.closeButton}
                onPress={() => setModalVisible(false)}
              >
                <Ionicons
                  name="close-outline"
                  size={24}
                  color={textColor}
                />
              </TouchableOpacity>
            </View>
            <FlatList
              data={Object.keys(iconMap)}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={styles.modalItem}
                  onPress={() => handleItemPress(item as keyof typeof iconMap)}
                >
                  <Ionicons
                    name={iconMap[item].icon}
                    size={20}
                    color={textColor}
                    style={styles.modalItemIcon}
                  />
                  <Text style={[styles.modalItemText, { color: textColor }]}>
                    {iconMap[item].name}
                  </Text>
                </TouchableOpacity>
              )}
              keyExtractor={(item) => item}
              showsVerticalScrollIndicator={false} // Hide the scroll indicator
            />
          </View>
        </TouchableOpacity>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  inputContainer: {
    width: '100%',
    marginBottom: 15,
    position: 'relative',
  },
  dropdown: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 10,
    borderWidth: 0.5,
  },
  dropdownText: {
    flex: 1,
    marginLeft: 10,
    fontSize: 14,
    fontFamily: 'Poppins-Light',
  },
  icon: {
    marginRight: 1,
  },
  chevronIcon: {
    position: 'absolute',
    right: 15,
  },
  modalOverlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContainer: {
    width: '80%',
    maxHeight: '47%',
    borderRadius: 10,
    padding: 20,
    elevation: 5,
  },
  headerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
    justifyContent: 'space-between',
  },
  closeButton: {
    padding: 5,
  },
  placeholderText: {
    fontSize: 16,
    fontFamily: 'Poppins-Regular',
    flex: 1,
    textAlign: 'center',
  },
  modalItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
  },
  modalItemIcon: {
    marginRight: 10,
  },
  modalItemText: {
    fontSize: 16,
    fontFamily: 'Poppins-Light',
  },
});

export default IconDropdown;
