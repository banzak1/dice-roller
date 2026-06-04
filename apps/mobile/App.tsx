import React, { useEffect, useRef } from 'react';
import { StyleSheet, Text, TouchableOpacity, View, Animated, Easing } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Accelerometer } from 'expo-sensors';
import { useDiceRoller } from '@dice-roller/core';

const SHAKE_THRESHOLD = 1.5;

export default function App() {
  const { value, isRolling, rollDice } = useDiceRoller({ rollDelayMs: 1500 });
  
  const rotateAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Accelerometer.setUpdateInterval(100);

    const subscription = Accelerometer.addListener(({ x, y, z }) => {
      const acceleration = Math.sqrt(x * x + y * y + z * z);
      if (acceleration >= SHAKE_THRESHOLD && !isRolling) {
        rollDice();
      }
    });

    return () => {
      subscription.remove();
    };
  }, [isRolling, rollDice]);

  useEffect(() => {
    if (isRolling) {
      Animated.loop(
        Animated.timing(rotateAnim, {
          toValue: 1,
          duration: 500,
          easing: Easing.linear,
          useNativeDriver: true,
        })
      ).start();

      Animated.sequence([
        Animated.timing(scaleAnim, {
          toValue: 1.2,
          duration: 250,
          useNativeDriver: true,
        }),
        Animated.timing(scaleAnim, {
          toValue: 1,
          duration: 250,
          useNativeDriver: true,
        })
      ]).start();
    } else {
      rotateAnim.stopAnimation();
      rotateAnim.setValue(0);
      scaleAnim.stopAnimation();
      scaleAnim.setValue(1);
    }
  }, [isRolling]);

  const rotateInterpolate = rotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg']
  });

  const animatedStyle = {
    transform: [
      { rotateX: rotateInterpolate },
      { rotateY: rotateInterpolate },
      { scale: scaleAnim }
    ]
  };

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      
      <TouchableOpacity onPress={rollDice} activeOpacity={0.8} disabled={isRolling}>
        <Animated.View style={[styles.diceContainer, animatedStyle]}>
          <Text style={styles.diceText}>{isRolling ? '?' : value}</Text>
        </Animated.View>
      </TouchableOpacity>

      <Text style={styles.instructions}>
        Tap the dice or shake your phone to roll!
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#242424',
    alignItems: 'center',
    justifyContent: 'center',
  },
  diceContainer: {
    width: 150,
    height: 150,
    backgroundColor: '#fff',
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.5,
    shadowRadius: 15,
  },
  diceText: {
    fontSize: 70,
    fontWeight: 'bold',
    color: '#333',
  },
  instructions: {
    marginTop: 40,
    color: 'rgba(255,255,255,0.7)',
    fontSize: 16,
  }
});
