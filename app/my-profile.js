import React from 'react'
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
  ImageBackground
} from 'react-native'
import { Ionicons, MaterialIcons, FontAwesome5 } from '@expo/vector-icons'
import { useRouter } from 'expo-router'
import { LinearGradient } from 'expo-linear-gradient'

export default function MyProfile() {
  const router = useRouter()

  // ✅ FIXED ITEM (Clickable row)
  const Item = (icon, title, value) => (
    <TouchableOpacity
      style={styles.item}
      onPress={() => router.push('/edit-profile')}
    >
      <View style={styles.left}>
        <View style={styles.iconBox}>{icon}</View>
        <Text style={styles.text}>
          {title}: <Text style={styles.value}>{value}</Text>
        </Text>
      </View>
      <Ionicons name="chevron-forward" size={18} color="#999" />
    </TouchableOpacity>
  )

  return (
    <View style={styles.container}>

      {/* HEADER */}
      <ImageBackground
        source={require('../assets/images/background.png')}
        style={styles.header}
        resizeMode="cover"
      >
        {/* GRADIENT */}
        <LinearGradient
          colors={['rgba(79,172,254,0.6)', 'rgba(255,255,255,0.8)']}
          style={styles.overlay}
        />

        {/* TOP BAR */}
        <View style={styles.headerTop}>
          <TouchableOpacity onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={24} color="#fff" />
          </TouchableOpacity>

          <Text style={styles.headerTitle}>My Profile</Text>

          <TouchableOpacity
            onPress={() => router.push('/edit-profile')}
            style={styles.editBtn}
          >
            <Ionicons name="pencil" size={16} color="#333" />
            <Text style={{ marginLeft: 5 }}>Edit</Text>
          </TouchableOpacity>
        </View>

        {/* PROFILE */}
        <View style={styles.profileRow}>
          <Image
            source={{
              uri: 'https://cdn-icons-png.flaticon.com/512/3135/3135715.png'
            }}
            style={styles.avatar}
          />

          <View>
            <Text style={styles.name}>Rahul Verma</Text>

            <View style={styles.row}>
              <Text style={styles.empId}>EMP10234</Text>

              <View style={styles.active}>
                <Text style={styles.activeText}>Active</Text>
              </View>
            </View>
          </View>
        </View>
      </ImageBackground>

      {/* CONTENT */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingTop: 15,
          paddingBottom: 40
        }}
      >
        <View style={styles.card}>

          {Item(<Ionicons name="call" size={18} color="#fff" />, 'Phone', '+91 98765 43210')}
          {Item(<Ionicons name="mail" size={18} color="#fff" />, 'Email', 'rahul.verma@email.com')}
          {Item(<Ionicons name="card" size={18} color="#fff" />, 'Employee ID', 'EMP10234')}
          {Item(<MaterialIcons name="work" size={18} color="#fff" />, 'Designation', 'Software Engineer')}
          {Item(<Ionicons name="business" size={18} color="#fff" />, 'Department', 'IT Department')}
          {Item(<Ionicons name="calendar" size={18} color="#fff" />, 'Date of Joining', '01 Jan, 2020')}
          {Item(<FontAwesome5 name="birthday-cake" size={16} color="#fff" />, 'Date of Birth', '15 July, 1990')}
          {Item(<Ionicons name="male" size={18} color="#fff" />, 'Gender', 'Male')}
          {Item(<Ionicons name="location" size={18} color="#fff" />, 'Location', 'New Delhi, India')}

        </View>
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
    height: 260,
    paddingTop: 35,
    paddingHorizontal: 15
  },

  overlay: {
    ...StyleSheet.absoluteFillObject
  },

  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },

  headerTitle: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold'
  },

  editBtn: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    alignItems: 'center'
  },

  profileRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 25
  },

  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginRight: 15,
    borderWidth: 3,
    borderColor: '#fff'
  },

  name: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1f2937'
  },

  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 5
  },

  empId: {
    color: '#555',
    marginRight: 10
  },

  active: {
    backgroundColor: '#22c55e',
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 12
  },

  activeText: {
    color: '#fff',
    fontSize: 12
  },

  card: {
    marginHorizontal: 15,
    marginTop: -20,
    paddingTop: 10
  },

  item: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 15,
    marginBottom: 12,
    elevation: 4,
    justifyContent: 'space-between'
  },

  left: {
    flexDirection: 'row',
    alignItems: 'center'
  },

  iconBox: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#3b82f6',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12
  },

  text: {
    fontSize: 14,
    fontWeight: '500'
  },

  value: {
    color: '#555'
  }
})