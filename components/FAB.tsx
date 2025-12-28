//rnf

import { Pressable, StyleSheet, Text,  } from 'react-native';
import React from 'react'

interface Props {
    position: 'Right'| 'Left'
    onPress?: () => void
    onLongPress? : () => void
    label: string
}
export default function FAB({position, onPress, onLongPress, label}: Props) {
  return (
    <Pressable
      style={({pressed}) => [
        styles.floatingPressable, 
        position === 'Right' ? styles.positionRight : styles.positionLeft, 
        pressed ? {opacity: 0.7} : {opacity: 1}
    ]}
      onPress={onPress}
      onLongPress={onLongPress}> 
        <Text style={{color: 'white', fontSize:20}}>{label}</Text>
      </Pressable>
  )
}

const styles = StyleSheet.create({
    floatingPressable : {
    position: 'absolute',
    bottom: 20,
    backgroundColor: '#65558F',
    padding: 20,
    borderRadius: 15,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.3
  },
  positionRight: {
    right: 20,
  },
  positionLeft: {
    left: 20,
  }
});