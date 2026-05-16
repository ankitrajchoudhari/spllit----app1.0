import React from 'react';
import { View, Text, StyleSheet, ScrollView, SafeAreaView, Platform, StatusBar } from 'react-native';
import { ShoppingBag, Coffee, Utensils, Zap } from 'lucide-react-native';

const THEME = {
  primary: '#FFD700',
  black: '#000000',
  white: '#FFFFFF',
  background: '#f9f9f9',
};

const Transaction = ({ title, amount, type, date, icon: Icon, color }: any) => (
  <View style={styles.transactionWrapper}>
    <View style={styles.transactionShadow} />
    <View style={styles.transactionCard}>
      <View style={[styles.iconWrapper, { backgroundColor: color }]}>
        <Icon size={20} color={THEME.black} strokeWidth={2.5} />
      </View>
      <View style={styles.transactionInfo}>
        <Text style={styles.transactionTitle}>{title}</Text>
        <Text style={styles.transactionDate}>{date}</Text>
      </View>
      <View style={styles.amountContainer}>
        <Text style={[styles.transactionAmount, { color: type === 'paid' ? '#FF5C5C' : '#00C853' }]}>
          {type === 'paid' ? '-' : '+'}${amount}
        </Text>
      </View>
    </View>
  </View>
);

export default function ActivityScreen() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Activity</Text>
        
        <View style={styles.summaryWrapper}>
          <View style={styles.summaryShadow} />
          <View style={styles.summaryCard}>
            <View style={styles.summaryItem}>
              <Text style={styles.summaryLabel}>You owe</Text>
              <Text style={styles.summaryAmountOwe}>$45.00</Text>
            </View>
            <View style={styles.summaryDivider} />
            <View style={styles.summaryItem}>
              <Text style={styles.summaryLabel}>You are owed</Text>
              <Text style={styles.summaryAmountOwed}>$120.50</Text>
            </View>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Recent Transactions</Text>
        
        <View style={styles.list}>
          <Transaction title="Dinner at Mario's" amount="45.00" type="paid" date="Today, 8:30 PM" icon={Utensils} color="#FF90E8" />
          <Transaction title="Coffee Run" amount="12.50" type="received" date="Yesterday, 10:15 AM" icon={Coffee} color="#90E8FF" />
          <Transaction title="Groceries" amount="85.20" type="paid" date="May 14" icon={ShoppingBag} color={THEME.primary} />
          <Transaction title="Internet Bill" amount="30.00" type="received" date="May 12" icon={Zap} color="#FFB347" />
          <Transaction title="Movie Tickets" amount="24.00" type="paid" date="May 10" icon={ShoppingBag} color="#90E8FF" />
        </View>

        <View style={{ height: 100 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: THEME.background,
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },
  container: {
    padding: 24,
  },
  title: {
    fontFamily: 'Lexend_700Bold',
    fontSize: 40,
    color: THEME.black,
    letterSpacing: -1,
    marginBottom: 24,
  },
  summaryWrapper: {
    marginBottom: 32,
  },
  summaryShadow: {
    position: 'absolute',
    top: 6,
    left: 6,
    right: -6,
    bottom: -6,
    backgroundColor: THEME.black,
    borderRadius: 16,
  },
  summaryCard: {
    flexDirection: 'row',
    backgroundColor: THEME.white,
    borderRadius: 16,
    borderWidth: 3,
    borderColor: THEME.black,
  },
  summaryItem: {
    flex: 1,
    padding: 20,
    alignItems: 'center',
  },
  summaryDivider: {
    width: 3,
    backgroundColor: THEME.black,
  },
  summaryLabel: {
    fontFamily: 'PlusJakartaSans_600SemiBold',
    fontSize: 14,
    color: '#5e5e5e',
    marginBottom: 4,
  },
  summaryAmountOwe: {
    fontFamily: 'Lexend_700Bold',
    fontSize: 24,
    color: '#FF5C5C',
  },
  summaryAmountOwed: {
    fontFamily: 'Lexend_700Bold',
    fontSize: 24,
    color: '#00C853',
  },
  sectionTitle: {
    fontFamily: 'Lexend_700Bold',
    fontSize: 24,
    color: THEME.black,
    marginBottom: 16,
  },
  list: {
    gap: 12,
  },
  transactionWrapper: {
    marginBottom: 6,
  },
  transactionShadow: {
    position: 'absolute',
    top: 4,
    left: 4,
    right: -4,
    bottom: -4,
    backgroundColor: THEME.black,
    borderRadius: 12,
  },
  transactionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: THEME.white,
    padding: 16,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: THEME.black,
  },
  iconWrapper: {
    width: 44,
    height: 44,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: THEME.black,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  transactionInfo: {
    flex: 1,
  },
  transactionTitle: {
    fontFamily: 'Lexend_600SemiBold',
    fontSize: 16,
    color: THEME.black,
    marginBottom: 2,
  },
  transactionDate: {
    fontFamily: 'PlusJakartaSans_500Medium',
    fontSize: 13,
    color: '#5e5e5e',
  },
  amountContainer: {
    alignItems: 'flex-end',
  },
  transactionAmount: {
    fontFamily: 'Lexend_700Bold',
    fontSize: 18,
  },
});
