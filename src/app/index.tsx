import { useState } from 'react';

import {
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';

import MenuCard from '../components/MenuCard';

const menuItems = [
  {
    id: '1',
    name: 'Chicken Burger',
    price: 250,
    details: 'Fresh chicken burger with cheese',
  },
  {
    id: '2',
    name: 'Zinger Burger',
    price: 350,
    details: 'Crispy zinger with special sauce',
  },
  {
    id: '3',
    name: 'French Fries',
    price: 120,
  },
  {
    id: '4',
    name: 'Pizza',
    price: 450,
    details: 'Delicious cheese pizza',
  },
  {
    id: '5',
    name: 'Cold Drink',
    price: 80,
  },
];

export default function HomeScreen() {

  const [orderCount, setOrderCount] = useState(0);
  const [total, setTotal] = useState(0);

  function handleAddItem(price: number) {
    setOrderCount(orderCount + 1);
    setTotal(total + price);
  }

  function handleClear() {
    setOrderCount(0);
    setTotal(0);
  }

  return (
    <SafeAreaView style={styles.container}>

      <Text style={styles.heading}>
        Campus Cafe
      </Text>

      <Text style={styles.subheading}>
        Our Food Menu
      </Text>

      <Text style={styles.itemCount}>
        {menuItems.length} items on the menu
      </Text>

      <FlatList
        data={menuItems}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <MenuCard
            name={item.name}
            price={item.price}
            details={item.details}
            onPress={() => handleAddItem(item.price)}
          />
        )}
        ListEmptyComponent={
          <Text style={styles.emptyText}>
            No items found
          </Text>
        }
        contentContainerStyle={styles.listContent}
      />

      <View style={styles.orderBox}>

        <Text style={styles.orderTitle}>
          Your Order
        </Text>

        <Text style={styles.orderText}>
          Items: {orderCount}
        </Text>

        <Text style={styles.orderText}>
          Total: Rs. {total}
        </Text>

        <Pressable
          style={styles.clearButton}
          onPress={handleClear}
        >
          <Text style={styles.buttonText}>
            Clear Order
          </Text>
        </Pressable>

      </View>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    padding: 15,
  },

  heading: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#24543b',
    marginTop: 10,
  },

  subheading: {
    fontSize: 20,
    textAlign: 'center',
    marginTop: 8,
    color: '#444444',
  },

  itemCount: {
    fontSize: 16,
    marginTop: 15,
    marginBottom: 5,
    fontWeight: 'bold',
  },

  listContent: {
    paddingBottom: 10,
    flexGrow: 1,
  },

  emptyText: {
    textAlign: 'center',
    fontSize: 18,
    marginTop: 30,
    color: 'red',
  },

  orderBox: {
    backgroundColor: '#ffffff',
    padding: 15,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#cccccc',
    marginTop: 10,
  },

  orderTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#24543b',
  },

  orderText: {
    fontSize: 17,
    marginVertical: 3,
  },

  clearButton: {
    backgroundColor: '#24543b',
    padding: 12,
    borderRadius: 8,
    marginTop: 10,
    alignItems: 'center',
  },

  buttonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },

});