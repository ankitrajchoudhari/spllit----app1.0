import React, { useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Dimensions } from 'react-native';
import { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import Animated, { useSharedValue, useAnimatedStyle, withSpring, withTiming } from 'react-native-reanimated';
import { Home, Compass, Activity, User } from 'lucide-react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const { width } = Dimensions.get('window');

const ICONS: Record<string, any> = {
  home: Home,
  compass: Compass,
  activity: Activity,
  user: User,
};

const THEME = {
  primary: '#FFD700', // Spllit Yellow
  black: '#000000',
  white: '#FFFFFF',
  background: '#f9f9f9',
};

// Animated button component to handle the neubrutalist press effect
const TabButton = ({ 
  isFocused, 
  onPress, 
  onLongPress, 
  iconName, 
  label 
}: { 
  isFocused: boolean; 
  onPress: () => void; 
  onLongPress: () => void;
  iconName: string;
  label: string;
}) => {
  const Icon = ICONS[iconName] || Home;
  const pressed = useSharedValue(0);

  useEffect(() => {
    if (isFocused) {
      pressed.value = withSpring(1, { damping: 15, stiffness: 200 });
    } else {
      pressed.value = withSpring(0, { damping: 15, stiffness: 200 });
    }
  }, [isFocused]);

  const animatedContainerStyle = useAnimatedStyle(() => {
    return {
      transform: [
        { translateY: isFocused ? 2 : 0 },
        { translateX: isFocused ? 2 : 0 },
      ],
      backgroundColor: isFocused ? THEME.primary : THEME.white,
    };
  });

  const animatedShadowStyle = useAnimatedStyle(() => {
    return {
      transform: [
        { translateY: isFocused ? 0 : 4 },
        { translateX: isFocused ? 0 : 4 },
      ],
      opacity: isFocused ? 0 : 1,
    };
  });

  return (
    <TouchableOpacity
      accessibilityState={isFocused ? { selected: true } : {}}
      onPress={onPress}
      onLongPress={onLongPress}
      style={styles.tabButtonWrapper}
      activeOpacity={0.9}
    >
      <View style={styles.tabButtonContent}>
        {/* Shadow Layer */}
        <Animated.View style={[styles.tabButtonShadow, animatedShadowStyle]} />
        {/* Main Button Layer */}
        <Animated.View style={[styles.tabButton, animatedContainerStyle]}>
          <Icon color={THEME.black} size={24} strokeWidth={isFocused ? 3 : 2} />
          {isFocused && (
            <Text style={styles.tabLabel} numberOfLines={1}>
              {label}
            </Text>
          )}
        </Animated.View>
      </View>
    </TouchableOpacity>
  );
};

export function CustomTabBar({ state, descriptors, navigation }: BottomTabBarProps) {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.tabBarContainer, { paddingBottom: Math.max(insets.bottom + 12, 24) }]}>
      <View style={styles.tabBarInner}>
        {state.routes.map((route, index) => {
          const { options } = descriptors[route.key];
          const label =
            options.tabBarLabel !== undefined
              ? options.tabBarLabel
              : options.title !== undefined
              ? options.title
              : route.name;

          const isFocused = state.index === index;
          
          // The iconName we passed in options
          const iconName = options.tabBarIcon ? (options.tabBarIcon as any)({ color: '' }) : 'home';

          const onPress = () => {
            const event = navigation.emit({
              type: 'tabPress',
              target: route.key,
              canPreventDefault: true,
            });

            if (!isFocused && !event.defaultPrevented) {
              navigation.navigate(route.name, route.params);
            }
          };

          const onLongPress = () => {
            navigation.emit({
              type: 'tabLongPress',
              target: route.key,
            });
          };

          return (
            <TabButton
              key={route.key}
              isFocused={isFocused}
              onPress={onPress}
              onLongPress={onLongPress}
              iconName={iconName as string}
              label={label as string}
            />
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  tabBarContainer: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    paddingTop: 16,
    paddingHorizontal: 24,
    backgroundColor: 'transparent',
  },
  tabBarInner: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: THEME.white,
    padding: 8,
    borderRadius: 24, // 1.5rem Large Radius
    borderWidth: 3,
    borderColor: THEME.black,
    // Add the "Spllit" hard shadow to the bar itself
    shadowColor: THEME.black,
    shadowOffset: { width: 4, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 0,
    elevation: 0,
  },
  tabButtonWrapper: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabButtonContent: {
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
    // We want the width to expand slightly if focused to show the text,
    // but flex handles that mostly.
  },
  tabButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 16, // Level 2 Rounding
    borderWidth: 2,
    borderColor: THEME.black,
    zIndex: 2,
  },
  tabButtonShadow: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: THEME.black,
    borderRadius: 16,
    zIndex: 1,
  },
  tabLabel: {
    fontFamily: 'Lexend_700Bold',
    fontSize: 14,
    color: THEME.black,
    marginLeft: 8,
    textTransform: 'capitalize',
  },
});
