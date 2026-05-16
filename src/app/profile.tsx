import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView, Platform, StatusBar } from 'react-native';
import { Settings, CreditCard, Bell, Shield, HelpCircle, LogOut, ChevronRight } from 'lucide-react-native';

const THEME = {
  primary: '#FFD700',
  black: '#000000',
  white: '#FFFFFF',
  background: '#f9f9f9',
};

const SettingsItem = ({ icon: Icon, title, isDestructive }: any) => (
  <View style={styles.settingsItemWrapper}>
    <View style={styles.settingsItemShadow} />
    <TouchableOpacity style={styles.settingsItem}>
      <View style={[styles.iconWrapper, isDestructive && { backgroundColor: '#FFdad6', borderColor: '#ba1a1a' }]}>
        <Icon size={20} color={isDestructive ? '#ba1a1a' : THEME.black} strokeWidth={2.5} />
      </View>
      <Text style={[styles.settingsTitle, isDestructive && { color: '#ba1a1a' }]}>{title}</Text>
      {!isDestructive && <ChevronRight size={20} color="#5e5e5e" strokeWidth={2.5} />}
    </TouchableOpacity>
  </View>
);

export default function ProfileScreen() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Profile</Text>
        
        <View style={styles.profileCardWrapper}>
          <View style={styles.profileCardShadow} />
          <View style={styles.profileCard}>
            <View style={styles.avatarContainer}>
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>US</Text>
              </View>
              <View style={styles.proBadge}>
                <Text style={styles.proBadgeText}>PRO</Text>
              </View>
            </View>
            <View style={styles.profileInfo}>
              <Text style={styles.profileName}>User Smith</Text>
              <Text style={styles.profileHandle}>@user_smith</Text>
            </View>
            <TouchableOpacity style={styles.editButton}>
              <Text style={styles.editButtonText}>Edit</Text>
            </TouchableOpacity>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Account</Text>
        <View style={styles.settingsGroup}>
          <SettingsItem icon={CreditCard} title="Payment Methods" />
          <SettingsItem icon={Settings} title="Preferences" />
          <SettingsItem icon={Bell} title="Notifications" />
          <SettingsItem icon={Shield} title="Security & Privacy" />
        </View>

        <Text style={styles.sectionTitle}>Support</Text>
        <View style={styles.settingsGroup}>
          <SettingsItem icon={HelpCircle} title="Help Center" />
          <SettingsItem icon={LogOut} title="Log Out" isDestructive />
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
  profileCardWrapper: {
    marginBottom: 32,
  },
  profileCardShadow: {
    position: 'absolute',
    top: 6,
    left: 6,
    right: -6,
    bottom: -6,
    backgroundColor: THEME.black,
    borderRadius: 16,
  },
  profileCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: THEME.primary,
    padding: 20,
    borderRadius: 16,
    borderWidth: 3,
    borderColor: THEME.black,
  },
  avatarContainer: {
    marginRight: 16,
    position: 'relative',
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: THEME.white,
    borderWidth: 2,
    borderColor: THEME.black,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontFamily: 'Lexend_700Bold',
    fontSize: 24,
    color: THEME.black,
  },
  proBadge: {
    position: 'absolute',
    bottom: -4,
    right: -4,
    backgroundColor: '#FF90E8',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: THEME.black,
  },
  proBadgeText: {
    fontFamily: 'Lexend_700Bold',
    fontSize: 10,
    color: THEME.black,
  },
  profileInfo: {
    flex: 1,
  },
  profileName: {
    fontFamily: 'Lexend_700Bold',
    fontSize: 20,
    color: THEME.black,
    marginBottom: 4,
  },
  profileHandle: {
    fontFamily: 'PlusJakartaSans_600SemiBold',
    fontSize: 14,
    color: THEME.black,
    opacity: 0.8,
  },
  editButton: {
    backgroundColor: THEME.white,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 99,
    borderWidth: 2,
    borderColor: THEME.black,
  },
  editButtonText: {
    fontFamily: 'Lexend_600SemiBold',
    fontSize: 14,
    color: THEME.black,
  },
  sectionTitle: {
    fontFamily: 'Lexend_700Bold',
    fontSize: 20,
    color: THEME.black,
    marginBottom: 16,
  },
  settingsGroup: {
    gap: 12,
    marginBottom: 32,
  },
  settingsItemWrapper: {
    marginBottom: 4,
  },
  settingsItemShadow: {
    position: 'absolute',
    top: 4,
    left: 4,
    right: -4,
    bottom: -4,
    backgroundColor: THEME.black,
    borderRadius: 12,
  },
  settingsItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: THEME.white,
    padding: 16,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: THEME.black,
  },
  iconWrapper: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: THEME.background,
    borderWidth: 2,
    borderColor: THEME.black,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  settingsTitle: {
    flex: 1,
    fontFamily: 'Lexend_600SemiBold',
    fontSize: 16,
    color: THEME.black,
  },
});
