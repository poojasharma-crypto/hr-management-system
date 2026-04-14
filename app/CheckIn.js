import React from 'react'
import {
  View,
  Text,
  StyleSheet,
  ImageBackground,
  TouchableOpacity,
  Image,
  SafeAreaView,
  StatusBar
} from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import { LinearGradient } from 'expo-linear-gradient'
import { useRouter } from 'expo-router'

export default function CheckIn() {
  const router = useRouter()

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      <ImageBackground
        source={require('../assets/images/background.png')}
        style={styles.bg}
        resizeMode="cover"
      >
        <SafeAreaView style={{ flex: 1 }}>
          
          {/* HEADER */}
          <View style={styles.header}>
            <TouchableOpacity onPress={() => router.back()}>
              <Ionicons name="arrow-back" size={22} color="#fff" />
            </TouchableOpacity>

            <Text style={styles.headerTitle}>Check In</Text>

            <View style={{ width: 22 }} />
          </View>

          {/* AVATAR */}
          <View style={styles.avatarWrapper}>
            <Image
              source={require('../assets/images/men.png')}
              style={styles.avatar}
            />
          </View>

          {/* CARD */}
          <View style={styles.card}>
            {/* USER */}
            <Text style={styles.name}>Rahul Verma</Text>
            <Text style={styles.role}>Software Engineer</Text>
            <Text style={styles.dept}>IT Department</Text>

            {/* TIME */}
            <Text style={styles.time}>09:15 AM</Text>

            {/* INNER CARD */}
            <View style={styles.innerCard}>
              {/* LOCATION */}
              <View style={styles.locationRow}>
                <View style={styles.locationLeft}>
                  <Ionicons name="location" size={18} color="#3b82f6" />
                  <Text style={styles.locationText}>Office</Text>
                </View>

                <Ionicons name="chevron-forward" size={18} color="#9ca3af" />
              </View>

              <Text style={styles.detected}>Detected: ********</Text>

              {/* BUTTON */}
              <TouchableOpacity activeOpacity={0.9}>
                <LinearGradient
                  colors={['#22c55e', '#16a34a']}
                  style={styles.checkBtn}
                >
                  <View style={styles.clockCircle}>
                    <Ionicons name="time-outline" size={18} color="#16a34a" />
                  </View>

                  <Text style={styles.checkText}>Check In</Text>
                </LinearGradient>
              </TouchableOpacity>

              {/* ACTIONS */}
              <View style={styles.actions}>
                {actionBox('camera', 'Take Selfie')}
                {actionBox('create-outline', 'Add Note')}
                {actionBox('qr-code-outline', 'Scan QR')}
              </View>
            </View>

            {/* BOTTOM IMAGE */}
            <Image
              source={require('../assets/images/checkin.png')}
              style={styles.bottomImage}
            />
          </View>

        </SafeAreaView>
      </ImageBackground>
    </View>
  )
}

/* ACTION ITEM */
const actionBox = (icon, label) => (
  <TouchableOpacity style={styles.actionBox} activeOpacity={0.8}>
    <Ionicons name={icon} size={22} color="#334155" />
    <Text style={styles.actionText}>{label}</Text>
  </TouchableOpacity>
)

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000'
  },

  bg: {
    flex: 1
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 18,
    paddingTop: 40 
  },

  headerTitle: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '600',
    letterSpacing: 0.3
  },

  avatarWrapper: {
    alignItems: 'center',
    marginTop: 20,
    zIndex: 10
  },

  avatar: {
    width: 95,
    height: 95,
    borderRadius: 50,
    borderWidth: 3,
    borderColor: '#fff'
  },

  card: {
    flex: 1,
    marginTop: -40,
    backgroundColor: '#f8fafc',
    borderTopLeftRadius: 34,
    borderTopRightRadius: 34,
    paddingTop: 60,
    paddingHorizontal: 20
  },

  name: {
    textAlign: 'center',
    fontSize: 19,
    fontWeight: '700',
    color: '#1e293b'
  },

  role: {
    textAlign: 'center',
    fontSize: 13,
    color: '#64748b'
  },

  dept: {
    textAlign: 'center',
    fontSize: 13,
    color: '#64748b',
    marginBottom: 10
  },

  time: {
    textAlign: 'center',
    fontSize: 32,
    fontWeight: '800',
    color: '#0f172a',
    marginVertical: 12,
    letterSpacing: 1
  },

  innerCard: {
    backgroundColor: '#fff',
    borderRadius: 22,
    padding: 16,
    marginTop: 10,

    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 6
  },

  locationRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },

  locationLeft: {
    flexDirection: 'row',
    alignItems: 'center'
  },

  locationText: {
    marginLeft: 8,
    fontSize: 14,
    fontWeight: '500'
  },

  detected: {
    fontSize: 12,
    color: '#94a3b8',
    marginTop: 8
  },

  checkBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 30,
    paddingVertical: 14,
    marginTop: 12
  },

  clockCircle: {
    width: 36,
    height: 36,
    borderRadius: 20,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10
  },

  checkText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600'
  },

  actions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 16
  },

  actionBox: {
    width: '30%',
    alignItems: 'center',
    paddingVertical: 12,
    borderRadius: 14,
    backgroundColor: '#f1f5f9'
  },

  actionText: {
    fontSize: 11,
    marginTop: 6,
    textAlign: 'center',
    color: '#334155'
  },

  bottomImage: {
    width: '100%',
    height: 130,
    resizeMode: 'cover',
    marginTop: 20
  }
})