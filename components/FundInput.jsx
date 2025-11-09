import { View, TextInput, Button, StyleSheet,Modal, Image } from "react-native";
import { useEffect, useState } from "react";
import DropDown from "./DropDown";
import jsonData from '../assets/data/mf.json'
import Dropdown from "./DropDown";

function FundInput(props){
    const [enteredFund, setEnterdFund] = useState('')
    const [enteredAMC, setEnteredAMC] = useState('')
    const [amcNames,setAMCNames] = useState([])
     const [amcFundNames,setAMCFundNames] = useState([])
    const [fundNames,setFundNames] = useState([])

   function addFundHandler() {    
        const amcDetails = fundNames.find(amc => amc.amc_name === enteredAMC)
        const fundDetails = amcDetails.fundList.find(fund => fund.mf_name === enteredFund)
        props.onAddHandler(enteredFund,fundDetails.mf_id);
    }

    function handleSelectedAMC(selectedAMC) {
        setEnteredAMC(selectedAMC)
        const fundDetails = fundNames.find(fund => fund.amc_name === selectedAMC); 
        const fundNamesTest = fundDetails.fundList.map(fund =>{
            return {
          'label':fund.mf_name,
          'value':fund.mf_name
        }        
      } );
      setAMCFundNames(fundNamesTest)
    }

    function handleSelectedFund(selectedFund) {
        setEnterdFund(selectedFund)
    }
    useEffect(() => {
      const amcsList = jsonData.AMCs_and_MutualFunds;
      const amcNames = amcsList.map(amc =>{
        return {
          'label':amc.amc_name,
          'value':amc.amc_name
        }        
      } );
      const fundNames = amcsList.map(amc =>{
        return {
          'amc_name':amc.amc_name,
          'fundList':amc.mutual_funds.map( mf => {
            return {
              'mf_name': mf.mf_name ,
              'mf_id': mf.mf_id
            }})
        }        
      } );
      setAMCNames(amcNames)
      setFundNames(fundNames)       
    },[])
    
    return (
      <Modal visible={props.visible} animationType="slide">
        <View style={styles.inputContainer}>
            <Image style={styles.image} source={require('../assets/images/goal.png')}/>
            <View style={styles.dropDownContainer}>
              <View style={styles.dropDown}>
                  <DropDown 
                dynamicItems={amcNames} 
                titleText="AMC Selector" 
                placeHolder="Select a AMC"
                onSelectedAMC = {handleSelectedAMC}
                disabled={false}
                />
              </View>
              <View style={styles.dropDown}>
                  <DropDown 
                disabled={ !enteredAMC && true}
                dynamicItems={amcFundNames} 
                titleText="Fund Selector" 
                placeHolder="Select a Fund"
                onSelectedAMC = {handleSelectedFund}
                />
              </View>            
            </View>            
            <View style={styles.buttonContainer}>
              <View style={styles.button}>
                <Button title='Add Funds'onPress={addFundHandler} color="#b180f0"/>
              </View>
              <View style={styles.button}>
                 <Button title="Cancel" onPress={props.onCancel} color="#f31282"/>
              </View>           
            </View>
        </View>
      </Modal>
    )
}

const styles = StyleSheet.create({
  inputContainer : {
    flex: 1,
    justifyContent: 'center',
    alignItems:'center',
    padding: 16,
    backgroundColor: "#311b6b"
  },
  image : {
    height: 100,
    width: 100,
    padding: 20
  },
  textInput : {
    borderWidth: 1,
    borderColor: "#e4d0ff",
    backgroundColor:"#e4d0ff",
    borderRadius: 6,
    color: "#120438",
    padding: 16,
    width: '100%'
  },
  buttonContainer : {
    marginTop:16,
    flexDirection: 'row'
  },
  button : {
    width: 100,
    marginHorizontal : 8
  },
  dropDownContainer : {
    flexDirection: 'row'
  },
  dropDown : {
    width: 400,
    marginHorizontal : 8
  },
});
export default FundInput