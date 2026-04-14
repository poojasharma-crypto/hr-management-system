import React, { useState } from "react";
import { useRouter } from 'expo-router'
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  Platform,
} from "react-native";

const employees = [
  {
    id: 1,
    name: "Rahul Verma",
    role: "Software Engineer",
    dept: "IT Department",
    checkIn: "09:15 AM",
    checkOut: "06:10 PM",
    status: "Present",
    lastSeen: "Today",
    avatar: "RV",
    avatarBg: "#4A90D9",
  },
  {
    id: 2,
    name: "Anjali Singh",
    role: "HR Executive",
    dept: "HR Department",
    checkIn: "10:05 AM",
    checkOut: "06:00 PM",
    status: "Late",
    lastSeen: "2 weeks ago",
    avatar: "AS",
    avatarBg: "#E8A4C8",
  },
  {
    id: 3,
    name: "Aman Gupta",
    role: "Developer",
    dept: "IT Department",
    checkIn: "09:00 AM",
    checkOut: "06:00 PM",
    status: "Present",
    lastSeen: "3 weeks ago",
    avatar: "AG",
    avatarBg: "#5BB5E0",
  },
  {
    id: 4,
    name: "Priya Sharma",
    role: "UI Designer",
    dept: "Design Department",
    checkIn: "—",
    checkOut: "—",
    status: "Absent",
    lastSeen: "Yesterday",
    avatar: "PS",
    avatarBg: "#F4A261",
  },
  {
    id: 5,
    name: "Vikram Nair",
    role: "QA Engineer",
    dept: "IT Department",
    checkIn: "09:30 AM",
    checkOut: "01:00 PM",
    status: "Half Day",
    lastSeen: "Today",
    avatar: "VN",
    avatarBg: "#6C63FF",
  },
];

const weekDays = [
  { day: "Sun", date: 21 },
  { day: "Mon", date: 22 },
  { day: "Tue", date: 24, isToday: true },
  { day: "Wed", date: 25 },
  { day: "Thu", date: 26 },
  { day: "Fri", date: 27 },
  { day: "Sat", date: 28 },
];

const TABS = ["All", "Present", "Absent", "Late"];

const statusConfig = {
  Present:    { bg: "#E8F5E9", color: "#2E7D32", icon: "✓" },
  Late:       { bg: "#FFF8E1", color: "#F57F17", icon: "⏱" },
  Absent:     { bg: "#FFEBEE", color: "#C62828", icon: "✕" },
  "Half Day": { bg: "#E3F2FD", color: "#1565C0", icon: "◑" },
};

const StatusBadge = ({ status }) => {
 
  const s = statusConfig[status] || statusConfig.Present;
  return (
    <View style={[styles.badge, { backgroundColor: s.bg }]}>
      <Text style={[styles.badgeText, { color: s.color }]}>
        {s.icon}{"  "}{status}{status === "Late" ? " ›" : ""}
      </Text>
    </View>
  );
};

const stats = [
  { icon: "✅", count: "20", label: "Present",  color: "#2E7D32", bg: "#E8F5E9" },
  { icon: "❌", count: "02", label: "Absent",   color: "#C62828", bg: "#FFEBEE" },
  { icon: "⏱",  count: "01", label: "Late",     color: "#F57F17", bg: "#FFF8E1" },
  { icon: "⏰", count: "01", label: "Half Day", color: "#1565C0", bg: "#E3F2FD" },
];

const navItems = [
  { icon: "🏠", label: "Dashboard" },
  { icon: "📋", label: "Attendance" },
  { icon: "🔔", label: "Leave" },
  { icon: "👤", label: "Payroll" },
];

export default function AttendancePage() {
   const router = useRouter() 
  const [activeTab, setActiveTab]     = useState("All");
  const [selectedDay, setSelectedDay] = useState(21);
  const [search, setSearch]           = useState("");
  const [activeNav, setActiveNav]     = useState("Attendance");

  const filtered = employees.filter((e) => {
    const matchTab    = activeTab === "All" || e.status === activeTab;
    const matchSearch =
      e.name.toLowerCase().includes(search.toLowerCase()) ||
      e.dept.toLowerCase().includes(search.toLowerCase());
    return matchTab && matchSearch;
  });

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor="#1E90FF" />

      {/* ── Header ── */}
      <View style={styles.header}>
       <TouchableOpacity
  style={styles.backBtn}
  onPress={() => router.back()}
>
  <Text style={styles.backArrow}>‹</Text>
</TouchableOpacity>
        <Text style={styles.headerTitle}>Attendance</Text>
        <View style={{ width: 34 }} />
      </View>

      {/* ── Body ── */}
      <View style={styles.body}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {/* Attendance Summary */}
          <Text style={styles.sectionTitle}>
            Attendance Summary <Text style={styles.sectionSub}>(2024)</Text>
          </Text>

          {/* Week Selector */}
          <View style={styles.weekCard}>
            {weekDays.map((d) => (
              <TouchableOpacity
                key={d.date}
                onPress={() => setSelectedDay(d.date)}
                style={[
                  styles.dayItem,
                  selectedDay === d.date && styles.dayItemActive,
                ]}
              >
                <Text style={[styles.dayLabel, d.isToday && { color: "#1E90FF" }]}>
                  {d.day}
                </Text>
                <Text style={[styles.dayDate, d.isToday && { color: "#1E90FF" }]}>
                  {d.date}
                </Text>
                {d.isToday && <View style={styles.todayDot} />}
              </TouchableOpacity>
            ))}
          </View>

          {/* Summary Card */}
          <View style={styles.summaryCard}>
            <View style={styles.summaryTop}>
              <View style={styles.avatarWrap}>
                <View style={styles.avatarCircle}>
                  <Text style={styles.avatarEmoji}>👨‍💼</Text>
                </View>
                <View style={styles.clockBadge}>
                  <Text style={{ fontSize: 10 }}>⏬</Text>
                </View>
              </View>
              <View style={{ flex: 1, marginLeft: 12 }}>
                <Text style={styles.summaryName}>Attendance</Text>
                <Text style={styles.summaryTime}>Stas 9AM</Text>
              </View>
              <TouchableOpacity style={styles.reportBtn}>
                <Text style={styles.reportBtnText}>View Report ›</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.statsDivider} />

            <View style={styles.statsRow}>
              {stats.map((st) => (
                <View key={st.label} style={styles.statItem}>
                  <View style={styles.statIconRow}>
                    <View style={[styles.statIcon, { backgroundColor: st.bg }]}>
                      <Text style={{ fontSize: 10 }}>{st.icon}</Text>
                    </View>
                    <Text style={[styles.statCount, { color: st.color }]}>
                      {st.count}
                    </Text>
                  </View>
                  <Text style={styles.statLabel}>{st.label}</Text>
                </View>
              ))}
            </View>
          </View>

          {/* Today's Attendance */}
          <Text style={[styles.sectionTitle, { marginTop: 16 }]}>
            Today's Attendance
          </Text>

          {/* ── Filter Tabs: plain View row, NO nested ScrollView ── */}
          <View style={styles.tabsRow}>
            {TABS.map((tab) => (
              <TouchableOpacity
                key={tab}
                onPress={() => setActiveTab(tab)}
                style={[
                  styles.filterTab,
                  activeTab === tab && styles.filterTabActive,
                ]}
              >
                <Text
                  style={[
                    styles.filterTabText,
                    activeTab === tab && styles.filterTabTextActive,
                  ]}
                >
                  {tab}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Search — no elevation/shadow so it doesn't push tabs up */}
          <View style={styles.searchBox}>
            <Text style={styles.searchIcon}>🔍</Text>
            <TextInput
              value={search}
              onChangeText={setSearch}
              placeholder="Search employee..."
              placeholderTextColor="#AAB8C8"
              style={styles.searchInput}
            />
          </View>

          {/* Employee List */}
          {filtered.length === 0 ? (
            <Text style={styles.noResult}>No employees found</Text>
          ) : (
            filtered.map((emp) => (
              <TouchableOpacity
                key={emp.id}
                style={styles.empCard}
                activeOpacity={0.8}
              >
                <View style={[styles.empAvatar, { backgroundColor: emp.avatarBg }]}>
                  <Text style={styles.empAvatarText}>{emp.avatar}</Text>
                </View>
                <View style={styles.empInfo}>
                  <Text style={styles.empName}>{emp.name}</Text>
                  <Text style={styles.empRole}>{emp.role} · {emp.dept}</Text>
                  <Text style={styles.empTime}>{emp.checkIn} – {emp.checkOut}</Text>
                </View>
                <View style={styles.empRight}>
                  <StatusBadge status={emp.status} />
                  <Text style={styles.empLastSeen}>{emp.lastSeen}</Text>
                </View>
              </TouchableOpacity>
            ))
          )}
        </ScrollView>
      </View>

      {/* ── Bottom Nav ── */}
      <View style={styles.bottomNav}>
        {navItems.map((nav) => (
          <TouchableOpacity
            key={nav.label}
            onPress={() => setActiveNav(nav.label)}
            style={styles.navItem}
          >
            <Text style={styles.navIcon}>{nav.icon}</Text>
            <Text
              style={[
                styles.navLabel,
                activeNav === nav.label && { color: "#1E90FF" },
              ]}
            >
              {nav.label}
            </Text>
            {activeNav === nav.label && <View style={styles.navActiveBar} />}
          </TouchableOpacity>
        ))}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#1E90FF",
  },
  body: {
    flex: 1,
    backgroundColor: "#F0F4F8",
  },

  /* Header */
  header: {
    backgroundColor: "#1E90FF",
    paddingTop: Platform.OS === "android" ? (StatusBar.currentHeight ?? 24) + 8 : 12,
    paddingBottom: 14,
    paddingHorizontal: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  backBtn: {
    width: 34,
    height: 34,
    borderRadius: 12,
    backgroundColor: "rgba(255,255,255,0.25)",
    alignItems: "center",
    justifyContent: "center",
  },
  backArrow: {
    color: "#fff",
    fontSize: 24,
    lineHeight: 28,
  },
  headerTitle: {
    color: "#fff",
    fontSize: 19,
    fontWeight: "700",
    letterSpacing: 0.3,
  },

  /* Scroll */
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 30,
  },

  sectionTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: "#1A2B4A",
    marginBottom: 10,
    marginLeft: 2,
  },
  sectionSub: {
    color: "#8899AA",
    fontWeight: "500",
  },

  /* Week */
  weekCard: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 10,
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 12,
    shadowColor: "#1E90FF",
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 3,
  },
  dayItem: {
    alignItems: "center",
    paddingVertical: 6,
    paddingHorizontal: 5,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: "transparent",
    minWidth: 36,
  },
  dayItemActive: {
    borderColor: "#1E90FF",
    backgroundColor: "rgba(30,144,255,0.07)",
  },
  dayLabel: {
    fontSize: 11,
    color: "#8899AA",
    fontWeight: "600",
    marginBottom: 3,
  },
  dayDate: {
    fontSize: 16,
    fontWeight: "700",
    color: "#1A2B4A",
  },
  todayDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: "#4CAF50",
    marginTop: 3,
  },

  /* Summary Card */
  summaryCard: {
    backgroundColor: "#fff",
    borderRadius: 18,
    padding: 14,
    shadowColor: "#1E90FF",
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 4,
  },
  summaryTop: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 14,
  },
  avatarWrap: { width: 52, height: 52 },
  avatarCircle: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: "#DBEAFE",
    alignItems: "center",
    justifyContent: "center",
  },
  avatarEmoji: { fontSize: 24 },
  clockBadge: {
    position: "absolute",
    bottom: 0,
    right: 0,
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: "#1E90FF",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
    borderColor: "#fff",
  },
  summaryName: {
    fontSize: 15,
    fontWeight: "700",
    color: "#1A2B4A",
  },
  summaryTime: {
    fontSize: 12,
    color: "#8899AA",
    marginTop: 2,
  },
  reportBtn: {
    backgroundColor: "#2E7D32",
    borderRadius: 20,
    paddingVertical: 8,
    paddingHorizontal: 14,
  },
  reportBtnText: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "700",
  },
  statsDivider: {
    height: 1,
    backgroundColor: "#F0F4F8",
    marginBottom: 12,
  },
  statsRow: {
    flexDirection: "row",
    justifyContent: "space-around",
  },
  statItem: { alignItems: "center" },
  statIconRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    marginBottom: 4,
  },
  statIcon: {
    width: 20,
    height: 20,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  statCount: { fontSize: 18, fontWeight: "800" },
  statLabel: { fontSize: 11, color: "#8899AA", fontWeight: "500" },

  /* Filter Tabs — flat row, no nested ScrollView */
  tabsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  filterTab: {
    flex: 1,
    marginHorizontal: 3,
    paddingVertical: 7,
    borderRadius: 20,
    backgroundColor: "#fff",
    alignItems: "center",
    // no elevation/shadow — avoids overlap issues
    borderWidth: 1,
    borderColor: "#E8EEF5",
  },
  filterTabActive: {
    backgroundColor: "#1E90FF",
    borderColor: "#1E90FF",
  },
  filterTabText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#8899AA",
  },
  filterTabTextActive: {
    color: "#fff",
  },

  /* Search — no elevation, just a border */
  searchBox: {
    backgroundColor: "#fff",
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 10,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
    borderWidth: 1.5,
    borderColor: "#E0E8F0",
    // NO elevation / NO shadow here
  },
  searchIcon: {
    fontSize: 14,
    marginRight: 8,
    color: "#AAB8C8",
  },
  searchInput: {
    flex: 1,
    fontSize: 13,
    color: "#1A2B4A",
    padding: 0,
  },

  /* Employee Card */
  empCard: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 12,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
    shadowColor: "#000",
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 2,
  },
  empAvatar: {
    width: 46,
    height: 46,
    borderRadius: 23,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  empAvatarText: {
    color: "#fff",
    fontWeight: "800",
    fontSize: 14,
  },
  empInfo: { flex: 1 },
  empName: {
    fontSize: 14,
    fontWeight: "700",
    color: "#1A2B4A",
    marginBottom: 2,
  },
  empRole: { fontSize: 11, color: "#8899AA", marginBottom: 2 },
  empTime: { fontSize: 11, color: "#AAB8C8" },
  empRight: { alignItems: "flex-end" },
  empLastSeen: { fontSize: 11, color: "#AAB8C8", marginTop: 6 },

  /* Badge */
  badge: {
    borderRadius: 20,
    paddingVertical: 4,
    paddingHorizontal: 10,
  },
  badgeText: { fontSize: 12, fontWeight: "700" },

  noResult: {
    textAlign: "center",
    color: "#AAB8C8",
    fontSize: 13,
    padding: 30,
  },

  /* Bottom Nav */
  bottomNav: {
    backgroundColor: "#fff",
    borderTopWidth: 1,
    borderTopColor: "#EEF2F7",
    flexDirection: "row",
    justifyContent: "space-around",
    paddingTop: 10,
    paddingBottom: Platform.OS === "ios" ? 24 : 10,
    elevation: 10,
  },
  navItem: {
    alignItems: "center",
    paddingHorizontal: 16,
  },
  navIcon: { fontSize: 20, marginBottom: 3 },
  navLabel: { fontSize: 10, fontWeight: "600", color: "#8899AA" },
  navActiveBar: {
    marginTop: 4,
    width: 32,
    height: 3,
    borderRadius: 2,
    backgroundColor: "#1E90FF",
  },
});