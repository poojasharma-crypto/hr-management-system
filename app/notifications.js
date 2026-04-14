import React from 'react'
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity
} from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import { useRouter } from 'expo-router'

export default function Notifications() {
  const router = useRouter()

  const data = [
    {
      section: 'Today',
      items: [
        {
          id: '1',
          title: 'You are Shortlisted for Interview',
          desc: 'Your interview is scheduled on 25th April at 11:00 AM.',
          time: '5 mins ago',
          icon: 'calendar-outline',
          highlight: true
        }
      ]
    },
    {
      section: 'Yesterday',
      items: [
        {
          id: '2',
          title: 'Leave Approved',
          desc: 'Your leave has been approved by HR.',
          time: '1 day ago',
          icon: 'checkmark-circle-outline'
        },
        {
          id: '3',
          title: 'Company Meeting Tomorrow',
          desc: 'Meeting tomorrow at 10:00 AM.',
          time: '1 day ago',
          icon: 'notifications-outline'
        }
      ]
    },
    {
      section: 'Last Week',
      items: [
        {
          id: '4',
          title: 'Salary Credited',
          desc: 'Salary credited to your account.',
          time: '4 days ago',
          icon: 'card-outline'
        },
        {
          id: '5',
          title: 'Profile Update Required',
          desc: 'Please update your profile.',
          time: '5 days ago',
          icon: 'person-outline'
        }
      ]
    }
  ]

  return (
    <View style={styles.container}>

      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => {
            if (router.canGoBack()) {
              router.back()
            } else {
              router.replace('/tabs')
            }
          }}
        >
          <Ionicons name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Notifications</Text>

        <View style={styles.filter}>
          <Text style={{ color: '#333' }}>All</Text>
        </View>
      </View>

      {/* LIST */}
      <FlatList
        data={data}
        keyExtractor={(item) => item.section}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 140 }}  // ✅ FIX
        renderItem={({ item }) => (
          <View>
            <Text style={styles.section}>{item.section}</Text>

            {item.items.map((n) => (
              <View key={n.id} style={styles.card}>

                {n.highlight && <View style={styles.dot} />}

                <View style={styles.iconBox}>
                  <Ionicons name={n.icon} size={20} color="#fff" />
                </View>

                <View style={{ flex: 1 }}>
                  <Text style={styles.title}>{n.title}</Text>
                  <Text style={styles.desc}>{n.desc}</Text>
                  <Text style={styles.time}>{n.time}</Text>
                </View>

                <Ionicons name="chevron-forward" size={18} color="#999" />
              </View>
            ))}
          </View>
        )}
      />

    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f2f4f7'
  },

  header: {
    backgroundColor: '#3b82f6',
    paddingTop: 50,
    paddingBottom: 20,
    paddingHorizontal: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20
  },

  headerTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600'
  },

  filter: {
    backgroundColor: '#fff',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20
  },

  section: {
    marginTop: 20,
    marginBottom: 10,
    paddingHorizontal: 16,
    fontWeight: '600',
    color: '#444'
  },

  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    marginHorizontal: 16,
    marginBottom: 12,
    padding: 12,
    borderRadius: 12,
    elevation: 2
  },

  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#3b82f6',
    marginRight: 8
  },

  iconBox: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#3b82f6',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10
  },

  title: {
    fontWeight: '600',
    fontSize: 14
  },

  desc: {
    fontSize: 12,
    color: '#666',
    marginTop: 2
  },

  time: {
    fontSize: 11,
    color: '#999',
    marginTop: 4
  }
})