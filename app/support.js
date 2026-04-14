import React, { useState } from 'react'
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  ImageBackground,
  TextInput,
  Image,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
  TouchableWithoutFeedback,
  Keyboard
} from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import { router } from 'expo-router'

export default function SupportScreen() {

  // ✅ FIXED: inside component
  const [message, setMessage] = useState("")

  const handleSend = () => {
    if (!message.trim()) return;

    alert("Message Sent: " + message);
    setMessage("");
  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >

        <SafeAreaView style={styles.container}>

          {/* Header */}
          <ImageBackground
            source={require('../assets/images/background.png')}
            style={styles.headerBg}
            imageStyle={styles.bgRadius}
          >
            <View style={styles.header}>
              <TouchableOpacity onPress={() => router.back()}>
                <Ionicons name="arrow-back" size={24} color="#fff" />
              </TouchableOpacity>

              <Text style={styles.headerTitle}>Support</Text>
              <View style={{ width: 24 }} />
            </View>

            <View style={styles.topContent}>
              <Image
                source={require('../assets/images/support.png')}
                style={styles.supportImage}
              />

              <View style={{ marginLeft: 10 }}>
                <Text style={styles.title}>How can we help you?</Text>
                <Text style={styles.subtitle}>
                  Our support team is here to assist you.
                </Text>
              </View>
            </View>
          </ImageBackground>

          <ScrollView
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
          >

            {/* Cards */}
            {cardItem('FAQs','Find answers','chatbubble-ellipses','#8b5cf6',() => router.push('/Faq'))}
            {cardItem('Chat','Instant help','chatbox','#22c55e',() => router.push('/Chat'))}
            {cardItem('Email','Send email','mail','#f97316',() => router.push('/EmailUs'))}

            {/* Message Box */}
            <Text style={styles.sectionTitle}>Send Message</Text>

            <View style={styles.messageBox}>
              <TextInput
                placeholder="Type your message..."
                value={message}
                onChangeText={setMessage}
                style={styles.input}
                multiline
              />

              <View style={styles.bottomRow}>
                <View style={styles.iconRow}>
                  <TouchableOpacity>
                    <Ionicons name="attach" size={20} color="#64748b" />
                  </TouchableOpacity>

                  <TouchableOpacity style={{ marginLeft: 15 }}>
                    <Ionicons name="menu" size={20} color="#64748b" />
                  </TouchableOpacity>
                </View>

                <TouchableOpacity style={styles.sendBtn} onPress={handleSend}>
                  <Ionicons name="send" size={16} color="#fff" />
                  <Text style={styles.sendText}>Send</Text>
                </TouchableOpacity>
              </View>
            </View>

            <View style={{ height: 100 }} />
          </ScrollView>

        </SafeAreaView>
      </KeyboardAvoidingView>
    </TouchableWithoutFeedback>
  )
}

/* Card */
const cardItem = (title, sub, icon, color, onPress) => (
  <TouchableOpacity style={styles.card} key={title} onPress={onPress}>
    <View style={styles.row}>
      <View style={[styles.iconCircle, { backgroundColor: color }]}>
        <Ionicons name={icon} size={18} color="#fff" />
      </View>

      <View style={{ flex: 1, marginLeft: 10 }}>
        <Text style={styles.cardTitle}>{title}</Text>
        <Text style={styles.cardSub}>{sub}</Text>
      </View>

      <Ionicons name="chevron-forward" size={20} color="#94a3b8" />
    </View>
  </TouchableOpacity>
)

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f1f5f9' },

  headerBg: {
    paddingTop: 50,
    paddingBottom: 30,
    paddingHorizontal: 15,
  },

  bgRadius: {
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between'
  },

  headerTitle: {
    color: '#fff',
    fontSize: 18
  },

  topContent: {
    flexDirection: 'row',
    marginTop: 20
  },

  supportImage: {
    width: 90,
    height: 90
  },

  title: { fontSize: 16, fontWeight: '600' },
  subtitle: { fontSize: 12, color: '#64748b' },

  card: {
    backgroundColor: '#fff',
    margin: 15,
    padding: 15,
    borderRadius: 15
  },

  row: { flexDirection: 'row', alignItems: 'center' },

  iconCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center'
  },

  cardTitle: { fontWeight: '600' },
  cardSub: { fontSize: 12, color: '#64748b' },

  sectionTitle: {
    marginLeft: 15,
    marginTop: 10,
    fontWeight: '600'
  },

  messageBox: {
    backgroundColor: '#fff',
    margin: 15,
    padding: 15,
    borderRadius: 15
  },

  input: {
    minHeight: 80,
    textAlignVertical: 'top'
  },

  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10
  },

  iconRow: {
    flexDirection: 'row'
  },

  sendBtn: {
    flexDirection: 'row',
    backgroundColor: '#3b82f6',
    padding: 10,
    borderRadius: 20
  },

  sendText: {
    color: '#fff',
    marginLeft: 5
  }
})