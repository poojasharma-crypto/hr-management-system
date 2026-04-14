import React from 'react'
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  ImageBackground
} from 'react-native'
import { Ionicons, FontAwesome5 } from '@expo/vector-icons'
import { Image } from 'react-native'
import { router } from 'expo-router'
import { useEffect } from 'react'
import { BackHandler } from 'react-native'
export default function SalaryScreen() {
  useEffect(() => {
  const backAction = () => {
    if (router.canGoBack()) {
      router.back()
      return true
    }
    return false
  }

  const backHandler = BackHandler.addEventListener(
    'hardwareBackPress',
    backAction
  )

  return () => backHandler.remove()
}, [])
  return (
    <View style={styles.container}>

      {/* Header */}
      <View style={styles.header}>
     <TouchableOpacity
  onPress={() => {
    if (router.canGoBack()) {
      router.back()
    }
  }}
>
          <Ionicons name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Salary</Text>

        <View style={{ width: 24 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>

        {/* ✅ Total Earnings Card with Background */}
        <View style={styles.card}>
          <ImageBackground
            source={require('../assets/images/background.png')}
            style={styles.bgImage}
            imageStyle={styles.bgRadius}
            resizeMode="cover"
          >
            {/* Overlay */}
            <View style={styles.overlay}>
              <View style={styles.row}>
               <View style={styles.walletBox}>
  <Image
    source={require('../assets/images/salary.png')}
    style={styles.walletImage}
  />
</View>

                <View style={{ marginLeft: 15 }}>
                  <Text style={styles.label}>Total Earnings</Text>
                  <Text style={styles.amount}>₹50,000</Text>
                  <Text style={styles.net}>Net Salary: ₹45,800</Text>
                </View>
              </View>
            </View>
          </ImageBackground>
        </View>

        {/* Salary Breakdown */}
        <Text style={styles.sectionTitle}>Salary Breakdown</Text>

        <View style={styles.whiteCard}>
          <View style={styles.row}>

            {/* Fake Pie */}
            <View style={styles.pie}>
              <View style={[styles.slice, { backgroundColor: '#3b82f6' }]}>
                <Text style={styles.sliceText}>50%</Text>
              </View>
              <View style={[styles.slice, { backgroundColor: '#f59e0b' }]}>
                <Text style={styles.sliceText}>20%</Text>
              </View>
              <View style={[styles.slice, { backgroundColor: '#22c55e' }]}>
                <Text style={styles.sliceText}>30%</Text>
              </View>
            </View>

            {/* Legend */}
    <View style={styles.legendContainer}>

  <View style={styles.legendRow}>
    <View style={[styles.colorBox, { backgroundColor: '#3b82f6' }]} />
    <Text style={styles.legendText}>Basic   ₹25,000</Text>
  </View>

  <View style={styles.legendRow}>
    <View style={[styles.colorBox, { backgroundColor: '#f59e0b' }]} />
    <Text style={styles.legendText}>Allowances   ₹15,000</Text>
  </View>

  <View style={styles.legendRow}>
    <View style={[styles.colorBox, { backgroundColor: '#22c55e' }]} />
    <Text style={styles.legendText}>Other   ₹10,000</Text>
  </View>

</View>
          </View>
        </View>

        {/* Earnings Details */}
        <Text style={styles.sectionTitle}>Earnings Details</Text>

        {renderItem('Basic Salary', '₹25,000', '+₹3,000 This month', '📘')}
        {renderItem('House Rent Allowance', '₹8,000', '+₹1,000 This month', '🏠')}
        {renderItem('Medical Allowance', '₹4,000', '+₹500 This month', '➕')}
        {renderItem('Travel Allowance', '₹3,000', '+₹1,000 This month', '🚕')}

        {/* Deductions */}
        <View style={styles.item}>
          <View style={styles.row}>
            <View style={[styles.iconCircle, { backgroundColor: '#ef4444' }]}>
              <Ionicons name="remove" size={18} color="#fff" />
            </View>
            <Text style={styles.itemText}>Deductions</Text>
          </View>
          <Text style={styles.itemAmount}>₹3,000</Text>
        </View>

        <View style={{ height: 80 }} />
      </ScrollView>
    </View>
  )
}

/* Reusable Item */
const renderItem = (title, amount, sub, emoji) => (
  <View style={styles.item} key={title}>
    <View style={styles.row}>
      <View style={styles.iconCircle}>
        <Text style={{ fontSize: 16 }}>{emoji}</Text>
      </View>

      <View>
        <Text style={styles.itemText}>{title}</Text>
        <Text style={styles.sub}>{sub}</Text>
      </View>
    </View>

    <Text style={styles.itemAmount}>{amount}</Text>
  </View>
)

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f1f5f9'
  },

  header: {
    backgroundColor: '#3b82f6',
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

  /* ✅ FIXED CARD */
  card: {
    margin: 15,
    borderRadius: 15,
    overflow: 'hidden',
    elevation: 3
  },

  bgImage: {
    width: '100%'
  },

  bgRadius: {
    borderRadius: 15
  },

  overlay: {
    backgroundColor: 'rgba(255,255,255,0.75)',
    padding: 15
  },

  /* Other white cards */
  whiteCard: {
    backgroundColor: '#fff',
    margin: 15,
    padding: 15,
    borderRadius: 15,
    elevation: 3
  },

  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between'
  },

  walletBox: {
    backgroundColor: '#f59e0b',
    padding: 15,
    borderRadius: 12
  },

  label: {
    color: '#64748b',
    fontSize: 14
  },

  amount: {
    fontSize: 24,
    fontWeight: 'bold'
  },

  net: {
    color: '#22c55e',
    fontSize: 14
  },

  sectionTitle: {
    marginHorizontal: 15,
    marginTop: 10,
    fontSize: 16,
    fontWeight: '600'
  },

  pie: {
    width: 120,
    height: 120,
    borderRadius: 60,
    overflow: 'hidden'
  },

  slice: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center'
  },

  sliceText: {
    color: '#fff',
    fontWeight: 'bold'
  },

  legend: {
    marginBottom: 10,
    fontSize: 14
  },

  item: {
    backgroundColor: '#fff',
    marginHorizontal: 15,
    marginTop: 10,
    padding: 15,
    borderRadius: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    elevation: 2
  },

  iconCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#3b82f6',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10
  },
legendRow: {
  flexDirection: 'row',
  alignItems: 'center',
  marginBottom: 12
},

colorBox: {
  width: 14,
  height: 14,
  borderRadius: 3,
  marginRight: 10
},

legendText: {
  fontSize: 14,
  color: '#1e293b',
  fontWeight: '500'
},
  itemText: {
    fontSize: 14,
    fontWeight: '500'
  },
walletBox: {
  
  padding: 10,
  borderRadius: 12,
  justifyContent: 'center',
  alignItems: 'center'
},



walletImage: {
  width: 90,
  height: 90,
  resizeMode: 'contain'
},
  sub: {
    fontSize: 12,
    color: '#64748b'
  },

  itemAmount: {
    fontSize: 14,
    fontWeight: '600'
  }
})