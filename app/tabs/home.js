import React from 'react'
import { Image, ImageBackground } from 'react-native'
import { useRouter } from 'expo-router'
import { useBottomTabBarHeight } from '@react-navigation/bottom-tabs'

import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  StatusBar,
  Platform,
} from 'react-native'
import {
  Ionicons,
  MaterialIcons,
  FontAwesome5,
  FontAwesome,
  MaterialCommunityIcons,
} from '@expo/vector-icons'

const BLUE = '#3b8fe8'

export default function Home() {
  const router = useRouter()
 const tabBarHeight = useBottomTabBarHeight()
  return (
    <View style={styles.root}>
      <StatusBar barStyle="light-content" backgroundColor={BLUE} translucent={false} />

   <ScrollView
        style={styles.scroll}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: tabBarHeight + 20 }}  // ✅ works now
      >

        {/* ─── HEADER ─── */}
        <ImageBackground
          source={require('../../assets/images/background.png')}
          style={styles.header}
          resizeMode="cover"
        >
           <View style={styles.overlay} />
          <View style={styles.headerRow}>
            <Image
              source={require('../../assets/images/men.png')}
              style={styles.profileImage}
            />
            <View style={styles.headerTexts}>
              <Text style={styles.helloText}>Hello, Rahul!</Text>
              <Text style={styles.dateText}>Tuesday, 24 April</Text>
            </View>
          </View>

          {/* White curve at bottom of header */}
          <View style={styles.headerCurve} />
        </ImageBackground>

        {/* ─── FLOATING ATTENDANCE CARD ─── */}
        <View style={styles.floatCard}>
          <View style={styles.fcLabelRow}>
            <View style={styles.greenCheck}>
              <Ionicons name="checkmark" size={12} color="#fff" />
            </View>
            <Text style={styles.fcLabel}>Days for this Month</Text>
          </View>

          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <Text style={[styles.statNum, { color: '#16a34a' }]}>08</Text>
              <Text style={styles.statLbl}>Present</Text>
            </View>

            <View style={styles.vDivider} />

            <View style={styles.statItem}>
              <Text style={[styles.statNum, { color: '#ef4444' }]}>02</Text>
              <Text style={styles.statLbl}>Absent</Text>
            </View>

            <View style={styles.vDivider} />

            <View style={styles.statItem}>
              <Text style={[styles.statNum, { color: '#f59e0b' }]}>01</Text>
              <Text style={styles.statLbl}>Applied</Text>
            </View>

            <TouchableOpacity  onPress={() => router.push('/CheckIn')} style={styles.clockInBtn}>
              <Text style={styles.clockInText}>Clock In →</Text>
              <Text style={styles.clockInSub}>You are in the office</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* ─── TOP 2×2 GRID ─── */}
        <View style={styles.grid}>

          {/* My Attendance */}
          <TouchableOpacity
            onPress={() => router.push('/MyAttendance')}
            activeOpacity={0.88}
            style={[styles.gridBox, { backgroundColor: '#2563eb' }]}
          >
            <View style={[styles.gc, { width: 115, height: 115, bottom: -32, right: -32 }]} />
            <View style={[styles.badge, { backgroundColor: '#ef4444' }]}>
              <Text style={styles.badgeTxt}>2</Text>
            </View>
            {/* Icon — left */}
     <View style={styles.boxContent}>
  <Image 
    source={require('../../assets/images/attendance.png')}
    style={styles.iconImage}
  />

  <Text style={styles.boxLabel}>
    MyAttendance
  </Text>
</View>
          </TouchableOpacity>

          {/* My Leaves */}
          <TouchableOpacity
            activeOpacity={0.88}
             onPress={() => router.push('/tabs/Leave')}
            style={[styles.gridBox, { backgroundColor: '#16a34a' }]}
          >
            <View style={[styles.gc, { width: 115, height: 115, bottom: -32, right: -32 }]} />
            <View style={[styles.badge, { backgroundColor: '#ef4444' }]}>
              <Text style={styles.badgeTxt}>1</Text>
            </View>
            {/* Icon — left */}
   <View style={styles.boxContent}>
  <Image
    source={require('../../assets/images/leave.png')}
    style={styles.iconImage}
  />

  <Text style={styles.boxLabel}>My Leaves</Text>
</View>
          </TouchableOpacity>

          {/* My Payroll */}
          <TouchableOpacity onPress={() => router.push('/salary')}
            activeOpacity={0.88}
            style={[styles.gridBox, { backgroundColor: '#ea580c' }]}
          >
            <View style={[styles.gc, { width: 115, height: 115, bottom: -32, right: -32 }]} />
            {/* Icon — left */}
         <View style={styles.boxContent}>
  <Image
    source={require('../../assets/images/payroll.png')}
    style={styles.iconImage}
  />

  <Text style={styles.boxLabel}>
    My Payroll
  </Text>
</View>
          </TouchableOpacity>

          {/* Announcements */}
          <TouchableOpacity
           onPress={() => router.push('/announcements')}
            activeOpacity={0.88}
            style={[styles.gridBox, { backgroundColor: '#7c3aed' }]}
          >
            <View style={[styles.gc, { width: 115, height: 115, bottom: -32, right: -32 }]} />
            <View style={[styles.badge, { backgroundColor: '#f97316' }]}>
              <Text style={styles.badgeTxt}>3</Text>
            </View>
            {/* Icon — left */}
        <View style={styles.boxContent}>
  <Image
    source={require('../../assets/images/announcement.png')}
    style={styles.iconImage}
  />

  <Text style={styles.boxLabel}>
    Announcements
  </Text>
</View>
          </TouchableOpacity>

        </View>

        {/* ─── UPCOMING LEAVE ─── */}
        <View style={styles.upcomingCard}>
          <View style={styles.upRow}>
            <Text style={styles.upTitle}>Upcoming Leave</Text>
            <TouchableOpacity  onPress={() => router.push('/tabs/Leave')} >
              <Text style={styles.viewAll}>View All</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.leaveRow}>
            <View style={styles.leaveIconBox}>
              <FontAwesome5 name="briefcase" size={20} color="#16a34a" />
            </View>
            <View style={styles.leaveInfo}>
              <Text style={styles.leaveName}>Casual Leave</Text>
              <Text style={styles.leaveDate}>Thursday, 27 Apr</Text>
            </View>
            <MaterialIcons name="chevron-right" size={22} color="#9ca3af" />
          </View>
        </View>

        {/* ─── BOTTOM GRID ─── */}
        <View style={styles.grid}>

          {/* My Staff */}
          <TouchableOpacity
            activeOpacity={0.88}
            style={[styles.gridBox, { backgroundColor: '#0ea5e9' }]}
          >
            <View style={[styles.gc, { width: 115, height: 115, bottom: -32, right: -32 }]} />
            {/* Icon — left */}
           <View style={styles.boxContent}>
  <MaterialCommunityIcons
    name="clipboard-list"
    size={50}
    color="#fff"
    style={{ marginBottom: 10 }}
  />

  <Text style={styles.boxLabel} numberOfLines={1}>
    My Staff
  </Text>
</View>
          </TouchableOpacity>

          {/* Notifications */}
          <TouchableOpacity onPress={() => router.push('/notifications')}
            activeOpacity={0.88}
            style={[styles.gridBox, { backgroundColor: '#6366f1' }]}
          >
            <View style={[styles.gc, { width: 115, height: 115, bottom: -32, right: -32 }]} />
            <View style={[styles.badge, { backgroundColor: '#ef4444' }]}>
              <Text style={styles.badgeTxt}>2</Text>
            </View>
            {/* Icon — left */}
            <View style={styles.boxContent}>
  <MaterialCommunityIcons
    name="chat-processing"
    size={50}
    color="#fff"
    style={{ marginBottom: 10 }}
  />

  <Text style={styles.boxLabel} numberOfLines={1}>
    Notifications
  </Text>
</View>
          </TouchableOpacity>

        </View>

      </ScrollView>
    </View>
  )
}

const styles = StyleSheet.create({

  root: {
    flex: 1,
    backgroundColor: BLUE,
  },

  scroll: {
    flex: 1,
    backgroundColor: '#eef2f7',
  },

  /* ── HEADER ── */
header: {
  height: 200,
  paddingTop: Platform.OS === 'android'
    ? (StatusBar.currentHeight || 28) + 10
    : 50,
  paddingHorizontal: 20,
  paddingBottom: 0,   // ← let the curve sit flush at bottom
  overflow: 'hidden',
},

  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },

profileImage: {
  width: 77,
  height: 100,
  borderRadius: 12,
  resizeMode: "cover",
  marginRight: 12,
  marginTop:25,
},

  headerTexts: {
    flex: 1,
    paddingBottom: 6,
  },

  helloText: {
    color: '#fff',
    fontSize: 28,
    fontWeight: '800',
    letterSpacing: 0.2,
  },

  dateText: {
    color: '#bfdbfe',
    fontSize: 14,
    marginTop: 3,
  },

  /* White curve at bottom of header */
  headerCurve: {
     position: 'absolute',
  bottom: 0,
  left: 0,
  right: 0,
  height: 40,
  backgroundColor: '#eef2f7',  // ← match your scroll background color
  borderTopLeftRadius: 36,
  borderTopRightRadius: 36,
  },

  /* ── FLOATING CARD ── */
  floatCard: {
    backgroundColor: '#fff',
    marginHorizontal: 16,
    marginTop: -55,
    borderRadius: 22,
    padding: 18,
    elevation: 10,
    shadowColor: '#64748b',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.16,
    shadowRadius: 16,
    zIndex: 20,
  },

  fcLabelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 16,
  },

  greenCheck: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: '#22c55e',
    alignItems: 'center',
    justifyContent: 'center',
  },

  fcLabel: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1f2937',
  },

  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },

  statItem: { alignItems: 'center' },

  statNum: {
    fontSize: 22,
    fontWeight: '900',
  },

  statLbl: {
    fontSize: 10,
    color: '#9ca3af',
    marginTop: 3,
    fontWeight: '500',
  },

  vDivider: {
    width: 1,
    height: 38,
    backgroundColor: '#e5e7eb',
  },
overlay: {
  ...StyleSheet.absoluteFillObject,
  backgroundColor: "rgba(0,0,0,0.3)", // adjust 0.2 - 0.5
},
  clockInBtn: {
    flex: 1,
    marginLeft: 6,
    borderRadius: 18,
    paddingVertical: 14,
    paddingHorizontal: 10,
    alignItems: 'center',
    backgroundColor: '#1d4ed8',
    elevation: 4,
    shadowColor: '#1d4ed8',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.35,
    shadowRadius: 6,
  },

  clockInText: {
    color: '#fff',
    fontWeight: '800',
    fontSize: 15,
    letterSpacing: 0.3,
  },

  clockInSub: {
    color: '#93c5fd',
    fontSize: 10,
    marginTop: 3,
  },

  /* ── GRID ── */
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 14,
    paddingTop: 16,
    gap: 12,
    marginBottom: 6,
  },

  /* KEY CHANGE: flexDirection row so icon + label sit side by side */
  gridBox: {
    width: '47.5%',
    borderRadius: 20,
    minHeight: 108,
    overflow: 'hidden',
    position: 'relative',
    elevation: 6,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    flexDirection: 'row',     // ← icon LEFT, label RIGHT
    alignItems: 'center',     // ← vertically centered
    paddingLeft: 10,
    paddingRight: 10,
    gap: 8,
  },

  /* Left section: holds the icon */
  iconSide: {
    width: 56,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
    zIndex: 2,
    position: 'relative',
  },

  /* Right section: label text */
  boxLabel: {
     color: '#fff',
  fontSize: 16,
  fontWeight: '600',
  textAlign: 'center',
  },

  /* Decorative faded circle */
  gc: {
    position: 'absolute',
    borderRadius: 999,
    backgroundColor: '#fff',
    opacity: 0.11,
  },

  /* Notification badge top-right */
  badge: {
    position: 'absolute',
    top: 9,
    right: 9,
    width: 25,
    height: 25,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2.5,
    borderColor: '#fff',
    zIndex: 5,
  },

  badgeTxt: {
    color: '#fff',
    fontSize: 11,
    fontWeight: '800',
  },

  /* Attendance icon: clock circle + green check overlay */


  greenCheckBadge: {
    position: 'absolute',
    bottom: -2,
    right: -6,
    backgroundColor: '#fff',
    borderRadius: 10,
    width: 20,
    height: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },

  /* Payroll icon: doc + rupee badge */
  payrollWrap: {
    flexDirection: 'row',
    alignItems: 'flex-end',
  },

  rupeeCircle: {
    marginLeft: -8,
    marginBottom: -2,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: 'rgba(255,255,255,0.28)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.5)',
  },

  /* ── UPCOMING LEAVE ── */
  upcomingCard: {
    backgroundColor: '#fff',
    marginHorizontal: 14,
    marginTop: 10,
    marginBottom: 6,
    borderRadius: 20,
    padding: 16,
    elevation: 3,
    shadowColor: '#94a3b8',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },

  upRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },

  upTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#111827',
  },

  viewAll: {
    fontSize: 13,
    color: '#6b7280',
    fontWeight: '500',
  },

  leaveRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: '#f9fafb',
    borderRadius: 14,
    padding: 12,
  },

  leaveIconBox: {
    width: 46,
    height: 46,
    borderRadius: 12,
    backgroundColor: '#dcfce7',
    alignItems: 'center',
    justifyContent: 'center',
  },

  leaveInfo: { flex: 1 },

  leaveName: {
    fontSize: 15,
    fontWeight: '700',
    color: '#16a34a',
  },

  leaveDate: {
    fontSize: 12,
    color: '#9ca3af',
    marginTop: 4,
  },
  iconImage: {
 width: 50,
    height: 50,
    borderRadius: 25,
     marginBottom: 10,  
    alignItems: 'center',
    justifyContent: 'center',
},
boxContent: {
  flex: 1,
  justifyContent: 'center',
 alignItems: 'flex-start' ,
},
})