import { Tabs } from 'expo-router'
import { Ionicons } from '@expo/vector-icons'
import { View, StyleSheet } from 'react-native'

export default function TabLayout() {
  return (
    <Tabs
      initialRouteName="home"
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarStyle: styles.tabBar,

        tabBarLabelStyle: {
          fontSize: 12,
          marginTop: -4,
          fontWeight: '500',
        },

        tabBarIcon: ({ color, focused }) => {
          let iconName

          if (route.name === 'home') {
            iconName = focused ? 'home' : 'home-outline'
          } else if (route.name === 'Attendance') {
            iconName = focused ? 'calendar' : 'calendar-outline'
          } else if (route.name === 'Leave') {
            iconName = focused ? 'document-text' : 'document-text-outline'
          } else if (route.name === 'ProfileScreen') {
            iconName = focused ? 'person' : 'person-outline'
          }

          return (
            <View style={styles.iconWrap}>
              <Ionicons name={iconName} size={22} color={color} />
            </View>
          )
        },

        tabBarActiveTintColor: '#0ea5e9',
        tabBarInactiveTintColor: '#94a3b8',
      })}
    >
      <Tabs.Screen name="home" options={{ title: 'Dashboard' }} />
      <Tabs.Screen name="Attendance" options={{ title: 'Attendance' }} />
      <Tabs.Screen name="Leave" options={{ title: 'Leave' }} />
      <Tabs.Screen name="ProfileScreen" options={{ title: 'Profile' }} />
    </Tabs>
  )
}

const styles = StyleSheet.create({
  tabBar: {
    position: 'absolute',
    height: 70,
    borderTopLeftRadius: 25,
    borderTopRightRadius: 25,
    backgroundColor: '#fff',
    elevation: 10,
  },

  iconWrap: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 5,
  },
})