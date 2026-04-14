import React from 'react'
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Image
} from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import { useRouter } from 'expo-router'
import { useBottomTabBarHeight } from '@react-navigation/bottom-tabs'
export default function Leave() {
const tabBarHeight = useBottomTabBarHeight()
  const router = useRouter()

  return (
    <View style={styles.container}>
      
      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => router.canGoBack() ? router.back() : router.push('/')}
        >
          <Ionicons name="arrow-back" size={22} color="#fff" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Leave</Text>
        <View style={{ width: 22 }} />
      </View>

  <ScrollView
    showsVerticalScrollIndicator={false}
    contentContainerStyle={{ paddingBottom: tabBarHeight + 30 }}
  >
        
        {/* LEAVE BALANCE */}
        <View style={styles.balanceHeader}>
          <Text style={styles.balanceText}>
            Leave Balance <Text style={{ color: '#777' }}>(2024)</Text>
          </Text>

          <TouchableOpacity  onPress={() => router.push('/ApplyLeave')}style={styles.applyBtn}>
            <Text style={styles.applyText}>Apply Leave</Text>
            <Ionicons name="chevron-forward" size={16} color="#fff" />
          </TouchableOpacity>
        </View>

        {/* CARDS */}
        <View style={styles.cardRow}>
          {card(require('../../assets/images/casual.png'), 4)}
          {card(require('../../assets/images/sick.png'), 5)}
          {card(require('../../assets/images/paid.png'), 6)}
          {card(require('../../assets/images/other.png'), 1)}
        </View>

        {/* RECENT */}
        <View style={styles.recentHeader}>
          <Text style={styles.recentText}>Recent Leave Requests</Text>
          <Text style={styles.viewAll}>View All</Text>
        </View>

        {/* LIST */}
        {leaveItem("Casual Leave", "Thursday, 27 Apr (1 day)", "Approved", "Today")}
        {leaveItem("Sick Leave", "12 – 14 April (3 days)", "Rejected", "2 weeks ago")}
        {leaveItem("Paid Leave", "03 – 04 April (2 days)", "Pending", "3 weeks ago")}
        {leaveItem("Other Leave", "05 – 06 April (2 days)", "Applied", "1 month ago")}

      </ScrollView>
    </View>
  )
}

/* CARD */
function card(image, count) {
  return (
    <View style={styles.card}>
      <View style={styles.badge}>
        <Text style={styles.badgeText}>{count}</Text>
      </View>
      <Image source={image} style={styles.fullImage} />
    </View>
  )
}

/* 🔥 LEAVE ITEM WITH APPLIED ICON */
function leaveItem(title, subtitle, status, time) {

  let iconImage
  let bgColor
  let textColor

  if (status === "Approved") {
    iconImage = require('../../assets/images/approved.png')
    bgColor = "#E6F7EC"
    textColor = "#2E7D32"
  } 
  else if (status === "Rejected") {
    iconImage = require('../../assets/images/rejected.png')
    bgColor = "#FDECEA"
    textColor = "#C62828"
  } 
  else if (status === "Pending") {
    iconImage = require('../../assets/images/pending.png')
    bgColor = "#FFF4E5"
    textColor = "#F57C00"
  } 
  else {
    // ✅ APPLIED ICON
    iconImage = require('../../assets/images/applied.png')
    bgColor = "#E3F2FD"
    textColor = "#1565C0"
  }

  return (
    <View style={styles.item}>
      
      <View style={styles.itemLeft}>
        <View style={styles.iconBox}>
          <Image source={iconImage} style={styles.iconImage} />
        </View>

        <View>
          <Text style={styles.itemTitle}>{title}</Text>
          <Text style={styles.itemSub}>{subtitle}</Text>
        </View>
      </View>

      <View style={styles.itemRight}>
        <Text style={[
          styles.status,
          {
            backgroundColor: bgColor,
            color: textColor
          }
        ]}>
          {status}
        </Text>

        <Text style={styles.time}>{time}</Text>
      </View>
    </View>
  )
}

/* STYLES */
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F7FB' },

  header: {
    backgroundColor: '#4A90E2',
    paddingTop: 50,
    paddingBottom: 20,
    paddingHorizontal: 15,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },

  headerTitle: { color: '#fff', fontSize: 18, fontWeight: '600' },

  balanceHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 15,
    alignItems: 'center'
  },

  balanceText: { fontSize: 16, fontWeight: '600' },

  applyBtn: {
    flexDirection: 'row',
    backgroundColor: '#2196F3',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 20,
    alignItems: 'center'
  },

  applyText: { color: '#fff', marginRight: 5 },

  cardRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
    marginTop: 10
  },

  card: {
    width: '23%',
    aspectRatio: 1,
    borderRadius: 15,
    overflow: 'hidden',
    position: 'relative'
  },

  fullImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover'
  },

  badge: {
    position: 'absolute',
    top: 0,
    right: 0,
    backgroundColor: '#fff',
    minWidth: 22,
    height: 22,
    paddingHorizontal: 5,
    borderRadius: 11,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10
  },

  badgeText: { fontSize: 12, fontWeight: 'bold' },

  recentHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 15
  },

  recentText: { fontWeight: '600' },

  viewAll: { color: '#2196F3' },

  item: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: 15,
    marginBottom: 10,
    padding: 15,
    backgroundColor: '#fff',
    borderRadius: 12
  },

  itemLeft: { flexDirection: 'row', alignItems: 'center' },

  iconBox: {
    width: 40,
    height: 40,
    backgroundColor: '#EAF2FF',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10
  },

  iconImage: {
    width: 26,
    height: 26,
    resizeMode: 'contain'
  },

  itemTitle: { fontWeight: '600' },

  itemSub: { color: '#777', fontSize: 12 },

  itemRight: { alignItems: 'flex-end' },

  status: {
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 10,
    fontSize: 12
  },

  time: {
    fontSize: 11,
    color: '#777',
    marginTop: 5
  }
})