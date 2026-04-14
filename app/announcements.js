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

export default function Announcements() {
  const router = useRouter()

  return (
    <View style={styles.container}>

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={22} color="#fff" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Announcements</Text>

        <TouchableOpacity style={styles.filterBtn}>
          <Text style={styles.filterText}>All</Text>
          <Ionicons name="chevron-forward" size={16} color="#333" />
        </TouchableOpacity>
      </View>

      {/* Content */}
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 100 }}>

        {/* Card 1 */}
        <View style={styles.card}>
          <Text style={styles.icon}>📅</Text>

          <View style={styles.cardContent}>
            <Text style={styles.title}>Office Picnic This Saturday!</Text>
            <Text style={styles.desc}>
              Join us for a fun-filled office picnic this Saturday, 27th April.
              Lunch and games included!
            </Text>

            <View style={styles.footerRow}>
              <Text style={styles.time}>2 days ago</Text>
              <View style={[styles.tag, { backgroundColor: '#34C759' }]}>
                <Text style={styles.tagText}>Event</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Card 2 */}
        <View style={styles.card}>
          <Text style={styles.icon}>❤️</Text>

          <View style={styles.cardContent}>
            <Text style={styles.title}>New Health Insurance Policy</Text>
            <Text style={styles.desc}>
              We have updated our health insurance policy to include better
              coverage benefits.
            </Text>

            <View style={styles.footerRow}>
              <Text style={styles.time}>Last Week</Text>
              <View style={[styles.tag, { backgroundColor: '#4A90E2' }]}>
                <Text style={styles.tagText}>Policy Update</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Card 3 */}
        <View style={styles.card}>
          <Text style={styles.icon}>📋</Text>

          <View style={styles.cardContent}>
            <Text style={styles.title}>Year-End Performance Reviews</Text>
            <Text style={styles.desc}>
              Reviews will be conducted from 1st to 10th May. Submit forms by 30th.
            </Text>

            <View style={styles.footerRow}>
              <Text style={styles.time}>Last Week</Text>
              <View style={[styles.tag, { backgroundColor: '#F5A623' }]}>
                <Text style={styles.tagText}>Reminder</Text>
              </View>
            </View>
          </View>
        </View>

      </ScrollView>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F6FB'
  },

  header: {
    backgroundColor: '#4A90E2',
    paddingTop: 50,
    paddingBottom: 20,
    paddingHorizontal: 15,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25
  },

  headerTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600'
  },

  filterBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20
  },

  filterText: {
    marginRight: 4,
    fontSize: 13
  },

  card: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    marginHorizontal: 15,
    marginTop: 15,
    borderRadius: 15,
    padding: 15,
    elevation: 3
  },

  icon: {
    fontSize: 32,
    marginRight: 12
  },

  cardContent: {
    flex: 1
  },

  title: {
    fontSize: 15,
    fontWeight: '600',
    marginBottom: 5
  },

  desc: {
    fontSize: 13,
    color: '#666',
    marginBottom: 10
  },

  footerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },

  time: {
    fontSize: 12,
    color: '#999'
  },

  tag: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 15
  },

  tagText: {
    color: '#fff',
    fontSize: 12
  }
})