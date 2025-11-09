import { StyleSheet,View,FlatList,Button } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import FundItem from './components/FundItem';
import FundInput from './components/FundInput';
export default function App() {

  const [ fundList, setFundList] = useState([])
  const [isModalVisible, setIsModalVisible] = useState(false)

  function addFundHandler(fundName, fundId){
    setFundList( funds =>
       [...funds, {
        text : fundName,
        id: fundId
       }])
       onStopStartFundhandler();
  }

  function onAddStartFundHandler(){
    setIsModalVisible(true)
  }

  function onStopStartFundhandler(){
    setIsModalVisible(false)
  }

  function deleteFundItem(id){
    setFundList((currentFunds) => {
      return currentFunds.filter((fund) => fund.id !== id)
    })
  }

  return (
    <>
    <StatusBar style='light'/>
    <View style={styles.appContainer}>
      <Button title='Add Fund' onPress={onAddStartFundHandler}/>
      <FundInput visible={isModalVisible} 
        onAddHandler={addFundHandler} 
        onCancel={onStopStartFundhandler}/>
      <View style={styles.fundsContainer}>
        <FlatList data={fundList} renderItem={(itemData) => {
          return <FundItem 
                  text={itemData.item.text} 
                  onDeleteItem={deleteFundItem}
                  id={itemData.item.id}/>
        }} 
        keyExtractor={(item, index) => {
          return item.id
        }}/>
      </View>
    </View>
    </>
  );

}

const styles = StyleSheet.create({
  appContainer : {
    flex:1,
    paddingTop:50,
    paddingHorizontal:16,
    backgroundColor:"#1e085a"
  },
  fundsContainer : {
    flex:5
  }
});
