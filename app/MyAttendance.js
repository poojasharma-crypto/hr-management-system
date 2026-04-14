import React from 'react'
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity
} from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import { LinearGradient } from 'expo-linear-gradient'
import { useRouter } from 'expo-router'


export default function Attendance() {
const router = useRouter()



  return (
    <View style={styles.container}>

      {/* HEADER */}
      <LinearGradient
        colors={['#6ec0f9', '#3b8fe8', '#1a6fd4']}
        style={styles.header}
      >
        <View style={styles.headerRow}>

          {/* BACK BUTTON */}
          <TouchableOpacity onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={22} color="#fff" />
          </TouchableOpacity>

          <Text style={styles.headerTitle}>My Attendance</Text>

          <View style={styles.calendarBtn}>
            <Text style={styles.calendarText}>Calendar</Text>
          </View>

        </View>
      </LinearGradient>

   <ScrollView
  showsVerticalScrollIndicator={false}
 contentContainerStyle={{ paddingBottom: 40 }}
>

        <Text style={styles.title}>Attendance Summary (April)</Text>

        {/* CARD */}
        <View style={styles.card}>

          {/* PROFILE */}
          <View style={styles.profileRow}>
            <View style={styles.avatar}>
              <Ionicons name="person" size={30} color="#3b8fe8" />
            </View>

            <View>
              <Text style={styles.profileTitle}>Attendance Summary</Text>
              <Text style={styles.profileSub}>(April)</Text>
            </View>
          </View>

          <View style={styles.divider} />

          {/* STATS */}
          <View style={styles.statsRow}>
            <View style={styles.statBox}>
              <Ionicons name="checkmark-circle" size={22} color="#16a34a" />
              <Text style={styles.green}>20</Text>
              <Text style={styles.label}>Present</Text>
            </View>

            <View style={styles.vLine} />

            <View style={styles.statBox}>
              <Ionicons name="close-circle" size={22} color="#ef4444" />
              <Text style={styles.red}>02</Text>
              <Text style={styles.label}>Absent</Text>
            </View>

            <View style={styles.vLine} />

            <View style={styles.statBox}>
              <Ionicons name="time" size={22} color="#f59e0b" />
              <Text style={styles.orange}>01</Text>
              <Text style={styles.label}>Late</Text>
            </View>

            <View style={styles.vLine} />

            <View style={styles.statBox}>
              <Ionicons name="moon" size={22} color="#2563eb" />
              <Text style={styles.blue}>01</Text>
              <Text style={styles.label}>Half Day</Text>
            </View>
          </View>

          {/* TOTAL */}
          <View style={styles.bottomRow}>

            <View style={styles.bottomItem}>
              <View style={styles.bottomTop}>
                <Ionicons name="time-outline" size={16} color="#16a34a" />
                <Text style={styles.bottomLabel}> Total Hours</Text>
              </View>
              <Text style={styles.bottomValue}>180 hrs</Text>
            </View>

            <View style={styles.bottomDivider} />

            <View style={styles.bottomItem}>
              <View style={styles.bottomTop}>
                <Ionicons name="time-outline" size={16} color="#f59e0b" />
                <Text style={styles.bottomLabel}> Total Late</Text>
              </View>
              <Text style={styles.bottomValue}>00 hrs 45 min</Text>
            </View>

          </View>

        </View>

        {/* TODAY */}
        <Text style={styles.today}>Today, Tuesday, 24 April</Text>

        {/* TABS */}
        <View style={styles.tabs}>
          <Text style={styles.tab}>Monthly</Text>
          <Text style={styles.tab}>Weekly</Text>
          <Text style={styles.activeTab}>Daily</Text>
        </View>

        {/* CLOCK IN */}
        <View style={styles.actionCard}>
          <View style={styles.actionRow}>
            <Ionicons name="checkmark-circle" size={26} color="#16a34a" />
            <Text style={styles.actionTitle}>Clock In</Text>

            <View style={styles.badge}>
              <Text style={styles.badgeText}>Present</Text>
            </View>
          </View>

          <Text style={styles.time}>09:15 AM • Office</Text>
          <Text style={styles.hours}>9 hours</Text>
        </View>

        {/* CLOCK OUT */}
        <View style={styles.actionCard}>
          <View style={styles.actionRow}>
            <Ionicons name="checkmark-circle" size={26} color="#16a34a" />
            <Text style={styles.actionTitle}>Clock Out</Text>

            <View style={styles.badge}>
              <Text style={styles.badgeText}>On Time</Text>
            </View>
          </View>

          <Text style={styles.time}>06:10 PM</Text>
        </View>

        {/* MONTH */}
        <View style={styles.monthRow}>
          <Text style={styles.monthText}>{'<'} April 2024 {'>'}</Text>
        </View>

        {/* HISTORY */}
        <View style={styles.historyCard}>
          <View style={styles.historyRow}>
            <Ionicons name="checkmark-circle" size={20} color="#16a34a" />
            <Text style={styles.historyTitle}>Monday, 23 April</Text>
          </View>

          <Text>09:15 AM — 06:09 PM</Text>
          <Text style={styles.historyHours}>8 hrs 54 min</Text>
        </View>

        <View style={styles.historyCard}>
          <View style={styles.historyRow}>
            <Ionicons name="calendar" size={20} color="#f59e0b" />
            <Text style={styles.historyTitle}>Sunday, 22 April</Text>
          </View>

          <Text>09:10 AM — 05:30 PM</Text>
          <Text style={styles.historyHours}>8 hrs 20 min</Text>
        </View>

      </ScrollView>
    </View>
  )
}
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#eef2f7' },

  header: {
    paddingTop: 50,
    paddingBottom: 25,
    paddingHorizontal: 15,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30
  },

  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },

  headerTitle: { color: '#fff', fontSize: 18, fontWeight: 'bold' },

  calendarBtn: {
    backgroundColor: '#fff',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20
  },

  calendarText: { color: '#3b8fe8', fontWeight: '600' },

  title: { fontSize: 16, fontWeight: 'bold', margin: 15 },

  card: {
    backgroundColor: '#fff',
    marginHorizontal: 15,
    borderRadius: 20,
    padding: 15,
    elevation: 8
  },

  profileRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },

  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#e0f2fe',
    justifyContent: 'center',
    alignItems: 'center'
  },

  profileTitle: { fontWeight: 'bold', fontSize: 16 },
  profileSub: { color: '#777' },

  divider: { height: 1, backgroundColor: '#eee', marginVertical: 12 },

  statsRow: { flexDirection: 'row', justifyContent: 'space-between' },

  statBox: { alignItems: 'center' },

  vLine: { width: 1, height: 40, backgroundColor: '#eee' },

  green: { color: '#16a34a', fontWeight: 'bold' },
  red: { color: '#ef4444', fontWeight: 'bold' },
  orange: { color: '#f59e0b', fontWeight: 'bold' },
  blue: { color: '#2563eb', fontWeight: 'bold' },

  label: { fontSize: 12, color: '#555' },

  bottomRow: { flexDirection: 'row', alignItems: 'center', marginTop: 15 },

  bottomItem: { flex: 1, alignItems: 'center' },

  bottomTop: { flexDirection: 'row', alignItems: 'center' },

  bottomLabel: { fontSize: 12, color: '#6b7280' },

  bottomValue: {
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 4
  },

  bottomDivider: { width: 1, height: 35, backgroundColor: '#e5e7eb' },

  today: { fontWeight: 'bold', margin: 15 },

  tabs: { flexDirection: 'row', gap: 10, marginHorizontal: 15 },

  tab: {
    backgroundColor: '#e5e7eb',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20
  },

  activeTab: {
    backgroundColor: '#3b8fe8',
    color: '#fff',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20
  },

  actionCard: {
    backgroundColor: '#fff',
    marginHorizontal: 15,
    marginTop: 12,
    borderRadius: 20,
    padding: 16,
    elevation: 6
  },

  actionRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },

  actionTitle: { fontWeight: 'bold', flex: 1 },

  badge: {
    backgroundColor: '#dcfce7',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 20
  },

  badgeText: { color: '#16a34a', fontSize: 12 },

  time: { marginTop: 5 },
  hours: { color: '#666' },

  monthRow: { alignItems: 'center', marginVertical: 15 },

  monthText: { fontWeight: 'bold' },

  historyCard: {
    backgroundColor: '#fff',
    marginHorizontal: 15,
    marginTop: 10,
    borderRadius: 20,
    padding: 15,
    elevation: 4
  },

  historyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 5
  },

  historyTitle: { fontWeight: 'bold' },

  historyHours: { color: '#666', marginTop: 3 }
})