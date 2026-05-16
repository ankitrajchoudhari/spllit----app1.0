import React from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput, TouchableOpacity, SafeAreaView, Platform, StatusBar } from 'react-native';
import { Search, UserPlus, CreditCard, Send } from 'lucide-react-native';

const THEME = {
  primary: '#FFD700', // Spllit Yellow
  black: '#000000',
  white: '#FFFFFF',
  background: '#f9f9f9',
};

const UserCard = ({ name, handle, avatarColor }: any) => (
  <View style={styles.cardWrapper}>
    <View style={styles.cardShadow} />
    <View style={styles.card}>
      <View style={[styles.avatar, { backgroundColor: avatarColor }]}>
        <Text style={styles.avatarText}>{name.charAt(0)}</Text>
      </View>
      <View style={styles.userInfo}>
        <Text style={styles.userName}>{name}</Text>
        <Text style={styles.userHandle}>@{handle}</Text>
      </View>
      <TouchableOpacity style={styles.actionButton}>
        <UserPlus size={20} color={THEME.black} strokeWidth={2.5} />
      </TouchableOpacity>
    </View>
  </View>
);

export default function ExploreScreen() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Explore</Text>
        
        <View style={styles.searchWrapper}>
          <View style={styles.searchShadow} />
          <View style={styles.searchContainer}>
            <Search size={24} color={THEME.black} strokeWidth={2.5} />
            <TextInput 
              style={styles.searchInput}
              placeholder="Search friends or groups..."
              placeholderTextColor="#5e5e5e"
            />
          </View>
        </View>

        <View style={styles.actionsContainer}>
          <View style={styles.actionItem}>
            <View style={[styles.actionIconWrapper, { backgroundColor: '#90E8FF' }]}>
              <Send size={24} color={THEME.black} strokeWidth={2.5} />
            </View>
            <Text style={styles.actionLabel}>Send</Text>
          </View>
          <View style={styles.actionItem}>
            <View style={[styles.actionIconWrapper, { backgroundColor: THEME.primary }]}>
              <CreditCard size={24} color={THEME.black} strokeWidth={2.5} />
            </View>
            <Text style={styles.actionLabel}>Request</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Suggested Friends</Text>
        
        <View style={styles.list}>
          <UserCard name="Alice Walker" handle="alicew" avatarColor="#FF90E8" />
          <UserCard name="Bob Smith" handle="bob_s" avatarColor="#90E8FF" />
          <UserCard name="Charlie Davis" handle="charlie.d" avatarColor={THEME.primary} />
          <UserCard name="Diana Prince" handle="wonderdiana" avatarColor="#FFB347" />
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
  searchWrapper: {
    marginBottom: 32,
  },
  searchShadow: {
    position: 'absolute',
    top: 4,
    left: 4,
    right: -4,
    bottom: -4,
    backgroundColor: THEME.black,
    borderRadius: 16,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: THEME.white,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: THEME.black,
  },
  searchInput: {
    flex: 1,
    fontFamily: 'PlusJakartaSans_500Medium',
    fontSize: 16,
    color: THEME.black,
    marginLeft: 12,
  },
  actionsContainer: {
    flexDirection: 'row',
    gap: 16,
    marginBottom: 32,
  },
  actionItem: {
    flex: 1,
    alignItems: 'center',
  },
  actionIconWrapper: {
    width: '100%',
    aspectRatio: 1.5,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: THEME.black,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  actionLabel: {
    fontFamily: 'Lexend_600SemiBold',
    fontSize: 14,
    color: THEME.black,
  },
  sectionTitle: {
    fontFamily: 'Lexend_700Bold',
    fontSize: 24,
    color: THEME.black,
    marginBottom: 16,
  },
  list: {
    gap: 16,
  },
  cardWrapper: {
    marginBottom: 4,
  },
  cardShadow: {
    position: 'absolute',
    top: 4,
    left: 4,
    right: -4,
    bottom: -4,
    backgroundColor: THEME.black,
    borderRadius: 12,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: THEME.white,
    padding: 12,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: THEME.black,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: THEME.black,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  avatarText: {
    fontFamily: 'Lexend_700Bold',
    fontSize: 16,
    color: THEME.black,
  },
  userInfo: {
    flex: 1,
  },
  userName: {
    fontFamily: 'Lexend_600SemiBold',
    fontSize: 16,
    color: THEME.black,
  },
  userHandle: {
    fontFamily: 'PlusJakartaSans_500Medium',
    fontSize: 14,
    color: '#5e5e5e',
  },
  actionButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: THEME.primary,
    borderWidth: 2,
    borderColor: THEME.black,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
