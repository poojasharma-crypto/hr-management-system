import React, { useState } from 'react'
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ImageBackground,
  Image,
  Platform
} from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import { useRouter } from 'expo-router'
import { LinearGradient } from 'expo-linear-gradient'

export default function ChangePassword() {
  const router = useRouter()

  const [currentPassword, setCurrentPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')

  const [showCurrent, setShowCurrent] = useState(false)
  const [showNew, setShowNew] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)

  return (
    <ImageBackground
      source={require('../assets/images/background.png')}
      style={styles.container}
      resizeMode="cover"
    >
      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={22} color="#fff" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Change Password</Text>

        <View style={{ width: 22 }} />
      </View>

      {/* CARD */}
      <View style={styles.card}>
        {/* ICON */}
        <Image
          source={require('../assets/images/lock.png')}
          style={styles.securityImage}
        />

        <Text style={styles.title}>Change Your Password</Text>
        <Text style={styles.subtitle}>
          Please enter your current password and a new password.
        </Text>

        {/* INPUTS */}
        {renderInput("Current Password", currentPassword, setCurrentPassword, showCurrent, setShowCurrent)}
        {renderInput("New Password", newPassword, setNewPassword, showNew, setShowNew)}
        {renderInput("Confirm New Password", confirmPassword, setConfirmPassword, showConfirm, setShowConfirm)}

        {/* MESSAGE */}
        <Text style={styles.msgTitle}>Send Message</Text>

        <View style={styles.messageBox}>
          <Ionicons name="attach-outline" size={18} color="#94a3b8" />

          <TextInput
            placeholder="Type your message..."
            placeholderTextColor="#9ca3af"
            style={styles.msgInput}
          />

          <TouchableOpacity activeOpacity={0.8}>
            <LinearGradient
              colors={['#4facfe', '#3b82f6']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.sendBtn}
            >
              <Ionicons name="paper-plane" size={16} color="#fff" />
              <Text style={styles.sendText}>Send</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </View>
    </ImageBackground>
  )
}

/* 🔁 Reusable Input */
function renderInput(label, value, setValue, show, setShow) {
  return (
    <View style={styles.inputWrapper}>
      <View style={styles.inputBox}>
        <Ionicons name="lock-closed" size={18} color="#94a3b8" />

        <TextInput
          placeholder={label}
          placeholderTextColor="#9ca3af"
          style={styles.input}
          secureTextEntry={!show}
          value={value}
          onChangeText={setValue}
        />

        <TouchableOpacity onPress={() => setShow(!show)}>
          <Ionicons
            name={show ? 'eye-off' : 'eye'}
            size={18}
            color="#9ca3af"
          />
        </TouchableOpacity>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 55,
    paddingBottom: 10
  },

  headerTitle: {
    color: '#fff',
    fontSize: 19,
    fontWeight: '600'
  },

  card: {
    flex: 1,
    backgroundColor: '#f9fafb',
    marginTop: 90,
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    padding: 20
  },

  securityImage: {
    width: 160,
    height: 160,
    alignSelf: 'center',
    marginTop: -110,
    marginBottom: 5,
    resizeMode: 'contain'
  },

  title: {
    textAlign: 'center',
    fontSize: 20,
    fontWeight: '700',
    color: '#1e293b'
  },

  subtitle: {
    textAlign: 'center',
    color: '#64748b',
    fontSize: 13,
    marginTop: 6,
    marginBottom: 10
  },

  inputWrapper: {
    marginTop: 12
  },

  inputBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 16,
    paddingHorizontal: 14,
    height: 56,

    // Shadow (iOS + Android)
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
    elevation: 3
  },

  input: {
    flex: 1,
    marginLeft: 10,
    fontSize: 14,
    color: '#111827'
  },

  msgTitle: {
    marginTop: 22,
    fontWeight: '600',
    color: '#334155',
    fontSize: 14
  },

  messageBox: {
    marginTop: 10,
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 10,
    flexDirection: 'row',
    alignItems: 'center',

    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
    elevation: 3
  },

  msgInput: {
    flex: 1,
    marginLeft: 10,
    fontSize: 14
  },

  sendBtn: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    alignItems: 'center'
  },

  sendText: {
    color: '#fff',
    marginLeft: 6,
    fontSize: 13,
    fontWeight: '500'
  }
})