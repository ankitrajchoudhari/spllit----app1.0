import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView, Platform, StatusBar } from 'react-native';
import { Share2, Zap, Shield, ChevronRight } from 'lucide-react-native';

const THEME = {
  primary: '#FFD700', // Spllit Yellow
  black: '#000000',
  white: '#FFFFFF',
  background: '#f9f9f9',
  surface: '#eeeeee',
};

// Custom Neubrutalist Card
const BrutalistCard = ({ title, description, icon: Icon, color }: any) => (
  <View style={styles.cardWrapper}>
    <View style={styles.cardShadow} />
    <TouchableOpacity activeOpacity={0.9} style={styles.card}>
      <View style={[styles.iconWrapper, { backgroundColor: color }]}>
        <Icon size={24} color={THEME.black} strokeWidth={2.5} />
      </View>
      <View style={styles.cardContent}>
        <Text style={styles.cardTitle}>{title}</Text>
        <Text style={styles.cardDescription}>{description}</Text>
      </View>
      <ChevronRight size={24} color={THEME.black} strokeWidth={3} />
    </TouchableOpacity>
  </View>
);

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView 
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Hey there! 👋</Text>
            <Text style={styles.title}>Ready to <Text style={styles.highlight}>Spllit</Text>?</Text>
          </View>
          <View style={styles.avatarWrapper}>
            <View style={styles.avatarShadow} />
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>US</Text>
            </View>
          </View>
        </View>

        <View style={styles.balanceContainerWrapper}>
          <View style={styles.balanceShadow} />
          <View style={styles.balanceContainer}>
            <Text style={styles.balanceLabel}>Total Saved</Text>
            <Text style={styles.balanceAmount}>$1,248.50</Text>
            <View style={styles.pillContainer}>
              <Text style={styles.pillText}>+ $45.00 this month</Text>
            </View>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Quick Actions</Text>
        
        <View style={styles.actionGrid}>
          <BrutalistCard 
            title="Split a Bill" 
            description="Share expenses instantly"
            icon={Zap}
            color={THEME.primary}
          />
          <BrutalistCard 
            title="Active Groups" 
            description="Manage shared costs"
            icon={Share2}
            color="#FF90E8" // Pink
          />
          <BrutalistCard 
            title="Security" 
            description="Privacy & Limits"
            icon={Shield}
            color="#90E8FF" // Light Blue
          />
        </View>

        {/* Padding for bottom tab bar */}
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
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 32,
  },
  greeting: {
    fontFamily: 'PlusJakartaSans_600SemiBold',
    fontSize: 16,
    color: '#5e5e5e',
    marginBottom: 4,
  },
  title: {
    fontFamily: 'Lexend_700Bold',
    fontSize: 32,
    color: THEME.black,
    letterSpacing: -1,
  },
  highlight: {
    color: THEME.primary,
    textShadowColor: THEME.black,
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 0,
  },
  avatarWrapper: {
    width: 48,
    height: 48,
  },
  avatarShadow: {
    position: 'absolute',
    top: 4,
    left: 4,
    right: -4,
    bottom: -4,
    backgroundColor: THEME.black,
    borderRadius: 24,
  },
  avatar: {
    width: 48,
    height: 48,
    backgroundColor: THEME.white,
    borderRadius: 24,
    borderWidth: 2,
    borderColor: THEME.black,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontFamily: 'Lexend_700Bold',
    fontSize: 16,
    color: THEME.black,
  },
  balanceContainerWrapper: {
    marginBottom: 32,
  },
  balanceShadow: {
    position: 'absolute',
    top: 8,
    left: 8,
    right: -8,
    bottom: -8,
    backgroundColor: THEME.black,
    borderRadius: 16,
  },
  balanceContainer: {
    backgroundColor: THEME.primary,
    padding: 24,
    borderRadius: 16,
    borderWidth: 3,
    borderColor: THEME.black,
  },
  balanceLabel: {
    fontFamily: 'Lexend_600SemiBold',
    fontSize: 16,
    color: THEME.black,
    marginBottom: 8,
  },
  balanceAmount: {
    fontFamily: 'Lexend_700Bold',
    fontSize: 48,
    color: THEME.black,
    letterSpacing: -2,
    marginBottom: 16,
  },
  pillContainer: {
    alignSelf: 'flex-start',
    backgroundColor: THEME.white,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 99,
    borderWidth: 2,
    borderColor: THEME.black,
  },
  pillText: {
    fontFamily: 'PlusJakartaSans_600SemiBold',
    fontSize: 14,
    color: THEME.black,
  },
  sectionTitle: {
    fontFamily: 'Lexend_700Bold',
    fontSize: 24,
    color: THEME.black,
    marginBottom: 16,
  },
  actionGrid: {
    gap: 16,
  },
  cardWrapper: {
    marginBottom: 8,
  },
  cardShadow: {
    position: 'absolute',
    top: 4,
    left: 4,
    right: -4,
    bottom: -4,
    backgroundColor: THEME.black,
    borderRadius: 16,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: THEME.white,
    padding: 16,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: THEME.black,
  },
  iconWrapper: {
    width: 48,
    height: 48,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: THEME.black,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  cardContent: {
    flex: 1,
  },
  cardTitle: {
    fontFamily: 'Lexend_700Bold',
    fontSize: 18,
    color: THEME.black,
    marginBottom: 4,
  },
  cardDescription: {
    fontFamily: 'PlusJakartaSans_500Medium',
    fontSize: 14,
    color: '#5e5e5e',
  },
});
