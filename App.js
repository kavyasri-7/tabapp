import React, { useState } from 'react';

import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';

import { NavigationContainer } from '@react-navigation/native';

import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

const Tab = createBottomTabNavigator();


// ---------------- FLOATING BUTTON ----------------

function FloatingButton() {

  const [pressed, setPressed] = useState(false);

  return (

    <TouchableOpacity

      activeOpacity={0.8}

      onPress={() => setPressed(!pressed)}

      style={[
        styles.floatingButton,

        {
          backgroundColor:
            pressed
              ? '#22c55e'
              : '#2563eb',
        },
      ]}
    >

      <Text style={styles.floatingButtonText}>
        +
      </Text>

    </TouchableOpacity>

  );
}


// ---------------- HOME SCREEN ----------------

function HomeScreen() {

  return (

    <View style={styles.screen}>

      <View style={styles.card}>

        <Text style={styles.icon}>
          🏠
        </Text>

        <Text style={styles.title}>
          Home Screen
        </Text>

        <Text style={styles.subtitle}>
          Welcome to the Home Page
        </Text>

      </View>

      <FloatingButton />

    </View>

  );
}


// ---------------- SEARCH SCREEN ----------------

function SearchScreen() {

  return (

    <View style={styles.screen}>

      <View style={styles.card}>

        <Text style={styles.icon}>
          🔍
        </Text>

        <Text style={styles.title}>
          Search Screen
        </Text>

        <Text style={styles.subtitle}>
          Search anything here
        </Text>

      </View>

      <FloatingButton />

    </View>

  );
}


// ---------------- PROFILE SCREEN ----------------

function ProfileScreen() {

  return (

    <View style={styles.screen}>

      <View style={styles.card}>

        <Text style={styles.icon}>
          👤
        </Text>

        <Text style={styles.title}>
          Profile Screen
        </Text>

        <Text style={styles.subtitle}>
          View your profile details
        </Text>

      </View>

      <FloatingButton />

    </View>

  );
}


// ---------------- APP ----------------

export default function App() {

  return (

    <NavigationContainer>

      <Tab.Navigator

        screenOptions={({ route }) => ({

          headerShown: false,

          tabBarActiveTintColor: '#ffffff',

          tabBarInactiveTintColor: '#cbd5e1',

          tabBarStyle: {
            backgroundColor: '#111827',
            height: 70,
            borderTopWidth: 0,
            paddingBottom: 8,
            paddingTop: 8,
          },

          tabBarLabelStyle: {
            fontSize: 13,
            fontWeight: 'bold',
          },

          // ---------------- TAB ICONS ----------------

          tabBarIcon: ({ focused }) => {

            let iconName;

            if (route.name === 'Home') {
              iconName = '🏠';
            }

            else if (route.name === 'Search') {
              iconName = '🔍';
            }

            else if (route.name === 'Profile') {
              iconName = '👤';
            }

            return (

              <View
                style={[
                  styles.iconContainer,

                  {
                    backgroundColor:
                      focused
                        ? '#2563eb'
                        : 'transparent',
                  },
                ]}
              >

                <Text style={styles.tabIcon}>
                  {iconName}
                </Text>

              </View>

            );
          },

        })}

      >

        <Tab.Screen
          name="Home"
          component={HomeScreen}
        />

        <Tab.Screen
          name="Search"
          component={SearchScreen}
        />

        <Tab.Screen
          name="Profile"
          component={ProfileScreen}
        />

      </Tab.Navigator>

    </NavigationContainer>

  );
}


// ---------------- STYLES ----------------

const styles = StyleSheet.create({

  // ---------- MAIN SCREEN ----------

  screen: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f3f4f6',
    padding: 20,
  },


  // ---------- CARD ----------

  card: {
    width: '100%',

    backgroundColor: '#ffffff',

    borderRadius: 25,

    padding: 30,

    alignItems: 'center',

    shadowColor: '#000',

    shadowOffset: {
      width: 0,
      height: 5,
    },

    shadowOpacity: 0.2,

    shadowRadius: 10,

    elevation: 8,
  },


  // ---------- SCREEN ICON ----------

  icon: {
    fontSize: 60,
    marginBottom: 20,
  },


  // ---------- TITLE ----------

  title: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 10,
  },


  // ---------- SUBTITLE ----------

  subtitle: {
    fontSize: 16,
    color: '#6b7280',
  },


  // ---------- TAB ICON CONTAINER ----------

  iconContainer: {
    width: 45,
    height: 45,

    borderRadius: 25,

    justifyContent: 'center',
    alignItems: 'center',
  },


  // ---------- TAB ICON ----------

  tabIcon: {
    fontSize: 22,
  },


  // ---------- FLOATING BUTTON ----------

  floatingButton: {

    position: 'absolute',

    bottom: 100,

    right: 25,

    width: 65,

    height: 65,

    borderRadius: 35,

    justifyContent: 'center',

    alignItems: 'center',

    shadowColor: '#2563eb',

    shadowOffset: {
      width: 0,
      height: 5,
    },

    shadowOpacity: 0.4,

    shadowRadius: 10,

    elevation: 10,
  },


  // ---------- FLOATING BUTTON TEXT ----------

  floatingButtonText: {
    color: '#ffffff',
    fontSize: 35,
    fontWeight: 'bold',
  },

});