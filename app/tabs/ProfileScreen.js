import React from 'react'
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView
} from 'react-native'
import { Ionicons, MaterialIcons, FontAwesome5 } from '@expo/vector-icons'
import { useRouter } from 'expo-router'
import { LinearGradient } from 'expo-linear-gradient'
import { useBottomTabBarHeight } from '@react-navigation/bottom-tabs'

export default function ProfileScreen() {
  const router = useRouter()
const tabBarHeight = useBottomTabBarHeight()

const menuItem = (icon, title, color, onPress) => (
  <TouchableOpacity style={styles.menuItem} onPress={onPress}>
    <View style={[styles.iconBox, { backgroundColor: color }]}>
      {icon}
    </View>

    <Text style={styles.menuText}>{title}</Text>

    <Ionicons
      name="chevron-forward"
      size={20}
      color="#999"
      style={{ marginLeft: 'auto' }}
    />
  </TouchableOpacity>
)

  return (
    <View style={styles.container}>

      {/* 🔵 GRADIENT HEADER */}
      <LinearGradient
        colors={['#4facfe', '#00c6ff']}
        style={styles.header}
      >
        <View style={styles.headerTop}>
          <TouchableOpacity onPress={() => {
  if (router.canGoBack()) {
    router.back()
  }
}}>
            <Ionicons name="arrow-back" size={24} color="#fff" />
          </TouchableOpacity>

          <Text style={styles.headerTitle}>Profile</Text>

          <View style={{ width: 24 }} />
        </View>
      </LinearGradient>

      {/* 🔵 CURVE EFFECT */}
      <View style={styles.curve} />

  <ScrollView
  showsVerticalScrollIndicator={false}
  contentContainerStyle={{ paddingBottom: tabBarHeight + 20 }}
>

        {/* PROFILE CARD */}
        <View style={styles.card}>
          <Image
            source={{ uri: 'https://cdn-icons-png.flaticon.com/512/3135/3135715.png' }}
            style={styles.avatar}
          />

          <View style={{ flex: 1 }}>
            <Text style={styles.name}>Rahul Verma</Text>

            <View style={styles.row}>
              <Text style={styles.empId}>EMP10234</Text>

              <View style={styles.activeBadge}>
                <Text style={styles.activeText}>Active</Text>
              </View>
            </View>

            <Text style={styles.info}>
              <Text style={styles.bold}>Designation:</Text> Software Engineer
            </Text>

            <Text style={styles.info}>
              <Text style={styles.bold}>Department:</Text> IT Department
            </Text>
          </View>

          <TouchableOpacity  onPress={() => router.push('/edit-profile')}  style={styles.editBtn}>
            <Ionicons name="pencil" size={16} color="#333" />
            <Text style={{ marginLeft: 5 }}>Edit</Text>
          </TouchableOpacity>
        </View>

        {/* MENU */}
        <View style={styles.menuContainer}>
  {menuItem(
  <Ionicons name="person" size={20} color="#fff" />,
  'My Profile',
  '#3b82f6',
  () => router.push('/my-profile')
)}
          {menuItem(<FontAwesome5 name="rupee-sign" size={18} color="#fff" />, 'Salary', '#0ea5e9' ,
  () => router.push('/salary'))}
    {/* 🔥 NEW BANK DETAILS */}
  {menuItem(
    <Ionicons name="card-outline" size={20} color="#fff" />,
    'bank details',
    '#14b8a6',
    () => router.push('/bank-details')
  )}
          {menuItem(<Ionicons name="folder" size={20} color="#fff" />, 'Documents', '#22c55e', () => router.push('/documents'))}
          {menuItem(<MaterialIcons name="lock" size={20} color="#fff" />, 'Change Password', '#f59e0b', () => router.push('/password'))}
          {menuItem(<Ionicons name="chatbubble-ellipses" size={20} color="#fff" />, 'Support', '#8b5cf6', () => router.push('/support'))}
        </View>

        {/* LOGOUT */}
        <TouchableOpacity style={styles.logout}>
          <View style={[styles.iconBox, { backgroundColor: '#ef4444' }]}>
            <Ionicons name="power" size={20} color="#fff" />
          </View>

          <Text style={styles.logoutText}>Logout</Text>

          <Ionicons name="chevron-forward" size={20} color="#999" style={{ marginLeft: 'auto' }} />
        </TouchableOpacity>

      </ScrollView>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f3f6fb'
  },

  header: {
    height: 130,
    paddingTop: 28,
    paddingHorizontal: 15
  },

  headerTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between'
  },

  headerTitle: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold'
  },

  // 🔵 Curve Shape
  curve: {
    position: 'absolute',
    top: 100,
    left: 0,
    right: 0,
    height: 40,
    backgroundColor: '#f3f6fb',
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30
  },

  card: {
    backgroundColor: '#fff',
    margin: 15,
    marginTop: 0,
    borderRadius: 20,
    padding: 15,
    flexDirection: 'row',
    alignItems: 'center',
    elevation: 5
  },

  avatar: {
    width: 70,
    height: 70,
    borderRadius: 35,
    marginRight: 15
  },

  name: {
    fontSize: 18,
    fontWeight: 'bold'
  },

  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 5
  },

  empId: {
    color: '#666',
    marginRight: 10
  },

  activeBadge: {
    backgroundColor: '#22c55e',
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 12
  },

  activeText: {
    color: '#fff',
    fontSize: 12
  },

  info: {
    fontSize: 13,
    color: '#444'
  },

  bold: {
    fontWeight: 'bold'
  },

  editBtn: {
    position: 'absolute',
    right: 10,
    top: 10,
    flexDirection: 'row',
    backgroundColor: '#eee',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 10
  },

  menuContainer: {
    marginHorizontal: 15
  },

  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 15,
    marginBottom: 12,
    elevation: 3
  },

  iconBox: {
    width: 42,
    height: 42,
    borderRadius: 21,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15
  },

  menuText: {
    fontSize: 15,
    fontWeight: '500'
  },

  logout: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    margin: 15,
    padding: 15,
    borderRadius: 15,
    elevation: 3
  },

  logoutText: {
    color: '#ef4444',
    fontSize: 16,
    fontWeight: 'bold'
  }
})