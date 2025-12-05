import React from 'react';
import {View, StyleSheet} from 'react-native';

interface Props {
  size?: number;
}

const NebulaLogo: React.FC<Props> = ({size = 60}) => {
  const logoSize = {
    width: size,
    height: size,
  };

  const innerSize = {
    width: size * 0.6,
    height: size * 0.6,
  };

  return (
    <View style={[styles.container, logoSize]}>
      {/* Outer ring */}
      <View style={[styles.outerRing, logoSize]} />
      
      {/* Middle ring */}
      <View style={[styles.middleRing, {
        width: size * 0.8,
        height: size * 0.8,
      }]} />
      
      {/* Inner core */}
      <View style={[styles.innerCore, innerSize]} />
      
      {/* Stars around */}
      <View style={[styles.star, styles.star1, {
        width: size * 0.1,
        height: size * 0.1,
        top: size * 0.1,
        right: size * 0.2,
      }]} />
      
      <View style={[styles.star, styles.star2, {
        width: size * 0.08,
        height: size * 0.08,
        bottom: size * 0.15,
        left: size * 0.1,
      }]} />
      
      <View style={[styles.star, styles.star3, {
        width: size * 0.06,
        height: size * 0.06,
        top: size * 0.3,
        left: -size * 0.1,
      }]} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'relative',
    justifyContent: 'center',
    alignItems: 'center',
  },
  outerRing: {
    position: 'absolute',
    borderRadius: 1000,
    borderWidth: 3,
    borderColor: '#4CAF50',
    backgroundColor: 'transparent',
  },
  middleRing: {
    position: 'absolute',
    borderRadius: 1000,
    backgroundColor: '#4CAF50',
    opacity: 0.3,
  },
  innerCore: {
    borderRadius: 1000,
    backgroundColor: '#66BB6A',
  },
  star: {
    position: 'absolute',
    backgroundColor: '#4CAF50',
    borderRadius: 2,
  },
  star1: {
    transform: [{rotate: '45deg'}],
  },
  star2: {
    transform: [{rotate: '45deg'}],
    opacity: 0.8,
  },
  star3: {
    transform: [{rotate: '45deg'}],
    opacity: 0.6,
  },
});

export default NebulaLogo;