import { View, Text, StyleSheet,Pressable } from "react-native"

function FundItem(props) {
    return (
       <View style={styles.fundItem}>
          <Pressable 
            android_ripple={{color: "#1a0202ff"}}
            onPress={props.onDeleteItem.bind(this, props.id)}>
            <Text style={styles.fundText}>{props.text}</Text> 
          </Pressable>
      </View>
     
    )
}

const styles = StyleSheet.create({
  fundItem :{
    margin: 8,
    borderRadius: 6,
    backgroundColor: '#5e0acc'   
  },
  fundText: {
     color: 'white',
     padding: 8
  }
})

export default FundItem