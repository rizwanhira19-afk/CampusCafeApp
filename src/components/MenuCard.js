import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
} from 'react-native';

export default function MenuCard({
  name,
  price,
  details,
  onPress,
}) {
  return (
    <Pressable onPress={onPress}>
      <View style={styles.card}>
        <Text style={styles.name}>{name}</Text>

        <Text style={styles.price}>
          Rs. {price}
        </Text>

        <Text style={styles.details}>
          {details || 'No details yet'}
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderColor: '#cccccc',
    borderRadius: 10,
    padding: 15,
    marginVertical: 7,
    backgroundColor: '#ffffff',
  },

  name: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333333',
  },

  price: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#16834a',
    marginTop: 5,
  },

  details: {
    fontSize: 14,
    color: '#666666',
    marginTop: 5,
  },
});