import React, { useEffect, useState } from 'react';
import { View, StyleSheet, Text } from 'react-native';
import DropDownPicker from 'react-native-dropdown-picker';

const Dropdown = ({dynamicItems, titleText, placeHolder, onSelectedAMC, disabled}) => {
  // 1. State for whether the dropdown is open or closed
  const [open, setOpen] = useState(false);

  // 2. State for the currently selected value (e.g., 'usa')
  const [value, setValue] = useState(null);

  // 3. State for the list of items (options) in the dropdown
  const [items, setItems] = useState(dynamicItems);
useEffect(() => {
    // This runs every time the 'dynamicItems' prop changes (i.e., when data loads)
    if (dynamicItems && dynamicItems.length > 0) {
      console.log("Dropdown: Populating items from Parent prop:", dynamicItems.length);
      setItems(dynamicItems);
    }
  }, [dynamicItems]);
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{titleText}</Text>
      
      {/* IMPORTANT: The zIndex is crucial! It ensures the dropdown list 
        renders over any other components on the screen when it opens.
      */}
      <DropDownPicker
        // Required Props for Control
        disabled={disabled}
        open={open}
        value={value}
        items={items}
        itemKey='value'
        // Required Setters
        setOpen={setOpen}
        setValue={(callback) => {
            const newValue = callback(value)
            setValue(newValue)
            onSelectedAMC(newValue) 
        }}
        setItems={setItems} // Only needed if items are dynamic

        // Optional/Customization Props
        placeholder={placeHolder}
        style={styles.dropdown}
        containerStyle={styles.containerStyle}
        // Setting a high zIndex for the currently active dropdown container
        zIndex={3000} 
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    //padding: 20,
  //  paddingTop: 80,
   // backgroundColor: '#fff',
   borderWidth: 1,
    borderColor: "#e4d0ff",
    backgroundColor:"#e4d0ff",
    borderRadius: 6,
    color: "#120438",
    padding: 16,
    width: '100%',
    // zIndex is set on the container to prevent overlapping issues 
    // with elements that come *after* the dropdown.
    zIndex: 1000, 
  },
  title: {
    fontSize: 18,
    marginBottom: 20,
    fontWeight: 'bold',
  },
  dropdown: {
    borderColor: '#ccc',
    minHeight: 50,
  },
  containerStyle: {
    // This style is for the main wrapping View of the dropdown
    height: 50,
    marginBottom: 50, // Space below the closed dropdown
  },
  selectedText: {
    marginTop: 20,
    fontSize: 16,
  }
});

export default Dropdown;