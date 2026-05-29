import React, { useEffect } from 'react';
import { View, TouchableOpacity, StyleSheet, Dimensions, Platform } from 'react-native';
import { BlurView } from 'expo-blur';
import { MotiView } from 'moti';
import { House, ChefHat, Ticket, Compass } from 'lucide-react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, { useAnimatedStyle, withSpring, useSharedValue } from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';

const { width } = Dimensions.get('window');

const BAR_HEIGHT = 76;
const INDICATOR_SIZE = 56;
const PADDING_HORIZONTAL = 12;

const CustomTabBar = ({ state, descriptors, navigation }) => {
    const insets = useSafeAreaInsets();
    
    // Floating layout
    const BAR_WIDTH = width * 0.92;
    const TAB_WIDTH = (BAR_WIDTH - (PADDING_HORIZONTAL * 2)) / state.routes.length;

    const indicatorPosition = useSharedValue(0);

    useEffect(() => {
        indicatorPosition.value = withSpring(state.index * TAB_WIDTH, {
            damping: 18,
            stiffness: 120,
            mass: 0.8,
            overshootClamping: false,
        });
    }, [state.index, TAB_WIDTH]);

    const indicatorStyle = useAnimatedStyle(() => {
        return {
            transform: [{ translateX: indicatorPosition.value }],
        };
    });

    return (
        <View style={[styles.container, { bottom: Math.max(insets.bottom, 24) }]}>
            <View style={styles.outerShadow}>
                <BlurView
                    intensity={85}
                    tint="dark"
                    style={styles.blurContainer}
                >
                    {/* Glowing Active Indicator Container */}
                    <Animated.View style={[styles.indicatorContainer, { width: TAB_WIDTH }, indicatorStyle]}>
                        <View style={styles.indicator} />
                    </Animated.View>

                    {/* Tab Items Container */}
                    <View style={styles.tabsContainer}>
                        {state.routes.map((route, index) => {
                            const { options } = descriptors[route.key];
                            const isFocused = state.index === index;

                            const onPress = () => {
                                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                                const event = navigation.emit({
                                    type: 'tabPress',
                                    target: route.key,
                                    canPreventDefault: true,
                                });

                                if (!isFocused && !event.defaultPrevented) {
                                    navigation.navigate(route.name);
                                }
                            };

                            let IconComponent;
                            if (route.name === 'Home') IconComponent = House;
                            else if (route.name === 'Dining') IconComponent = ChefHat;
                            else if (route.name === 'Events') IconComponent = Ticket;
                            else if (route.name === 'Visit') IconComponent = Compass;

                            if (!IconComponent) return null;

                            return (
                                <TouchableOpacity
                                    key={index}
                                    accessibilityRole="button"
                                    accessibilityState={isFocused ? { selected: true } : {}}
                                    activeOpacity={0.8}
                                    onPress={onPress}
                                    style={styles.tabItem}
                                >
                                    <MotiView
                                        animate={{
                                            scale: isFocused ? 1.1 : 1,
                                            translateY: isFocused ? -4 : 0, 
                                        }}
                                        transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                                        style={styles.iconContainer}
                                    >
                                        <IconComponent
                                            color={isFocused ? '#FF5A2A' : 'rgba(255,255,255,0.45)'}
                                            size={24}
                                            strokeWidth={isFocused ? 2.5 : 2}
                                        />

                                        {isFocused && (
                                            <MotiView
                                                from={{ opacity: 0, scale: 0, translateY: 10 }}
                                                animate={{ opacity: 1, scale: 1, translateY: 0 }}
                                                exit={{ opacity: 0, scale: 0 }}
                                                transition={{ type: 'spring', delay: 50 }}
                                                style={styles.activeDot}
                                            />
                                        )}
                                    </MotiView>
                                </TouchableOpacity>
                            );
                        })}
                    </View>
                </BlurView>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        position: 'absolute',
        left: 0,
        right: 0,
        alignItems: 'center',
        zIndex: 1000,
    },
    outerShadow: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 12 },
        shadowOpacity: 0.8,
        shadowRadius: 24,
        elevation: 15,
    },
    blurContainer: {
        width: width * 0.92,
        height: BAR_HEIGHT,
        borderRadius: BAR_HEIGHT / 2,
        flexDirection: 'row',
        alignItems: 'center',
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.08)',
        backgroundColor: 'rgba(15,15,15,0.6)', // Matte black tint
    },
    tabsContainer: {
        flexDirection: 'row',
        width: '100%',
        height: '100%',
        justifyContent: 'space-between',
        paddingHorizontal: PADDING_HORIZONTAL,
    },
    indicatorContainer: {
        position: 'absolute',
        height: '100%',
        justifyContent: 'center',
        alignItems: 'center',
        left: PADDING_HORIZONTAL, 
        zIndex: 0,
    },
    indicator: {
        width: INDICATOR_SIZE,
        height: INDICATOR_SIZE,
        borderRadius: INDICATOR_SIZE / 2,
        backgroundColor: 'rgba(255, 90, 42, 0.1)',
        borderWidth: 1,
        borderColor: 'rgba(255, 90, 42, 0.25)',
    },
    tabItem: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 1,
    },
    iconContainer: {
        justifyContent: 'center',
        alignItems: 'center',
        height: INDICATOR_SIZE,
        width: INDICATOR_SIZE,
    },
    activeDot: {
        width: 4,
        height: 4,
        borderRadius: 2,
        backgroundColor: '#FF5A2A',
        position: 'absolute',
        bottom: 6,
        shadowColor: '#FF5A2A',
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 1,
        shadowRadius: 6,
    }
});

export default CustomTabBar;
