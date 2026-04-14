import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  ImageBackground,
  Image,
  ScrollView,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
  TouchableWithoutFeedback,
  Keyboard,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";

export default function EmailUs() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  return (
    <ImageBackground
      source={require("../assets/images/background.png")}
      style={styles.bg}
      resizeMode="cover"
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <KeyboardAvoidingView
          style={{ flex: 1 }}
          behavior={Platform.OS === "ios" ? "padding" : "height"}
        >
          <SafeAreaView style={{ flex: 1 }}>
            <ScrollView
              showsVerticalScrollIndicator={false}
              keyboardShouldPersistTaps="handled"
            >

              {/* HEADER */}
              <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()}>
                  <Ionicons name="arrow-back" size={22} color="#fff" />
                </TouchableOpacity>

                <Text style={styles.headerTitle}>Email Us</Text>
                <View style={{ width: 22 }} />
              </View>

              {/* IMAGE */}
              <Image
                source={require("../assets/images/email.png")}
                style={styles.topImage}
                resizeMode="cover"
              />

              {/* CARD */}
              <View style={styles.card}>
                <Text style={styles.title}>Email Us</Text>
                <Text style={styles.subtitle}>
                  Our support team is here to assist you.
                </Text>

                {/* EMAIL */}
                <View style={styles.inputBox}>
                  <Ionicons name="mail-outline" size={18} color="#94a3b8" />
                  <TextInput
                    placeholder="Your Email"
                    placeholderTextColor="#94a3b8"
                    value={email}
                    onChangeText={setEmail}
                    style={styles.input}
                  />
                </View>

                {/* SUBJECT */}
                <View style={styles.inputBox}>
                  <Ionicons name="pencil-outline" size={18} color="#f59e0b" />
                  <TextInput
                    placeholder="Subject"
                    placeholderTextColor="#94a3b8"
                    value={subject}
                    onChangeText={setSubject}
                    style={styles.input}
                  />
                </View>

                {/* MESSAGE */}
                <View style={styles.messageBox}>
                  <TextInput
                    placeholder="Message"
                    placeholderTextColor="#94a3b8"
                    value={message}
                    onChangeText={setMessage}
                    style={styles.messageInput}
                    multiline
                  />

                  <TouchableOpacity style={styles.sendBtn}>
                    <Ionicons name="paper-plane" size={16} color="#fff" />
                    <Text style={styles.sendText}>Send</Text>
                  </TouchableOpacity>
                </View>

                {/* FOOTER */}
                <Text style={styles.footer}>
                  Or send us a direct email at
                </Text>

                <Text style={styles.email}>info@example.com</Text>
              </View>

            </ScrollView>
          </SafeAreaView>
        </KeyboardAvoidingView>
      </TouchableWithoutFeedback>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  bg: {
    flex: 1,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingTop: 50,
    paddingHorizontal: 15,
  },

  headerTitle: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "600",
  },

  topImage: {
    width: "100%",
    height: 160,
    marginTop: 20,
  },

  /* ✅ WHITE SOFT CARD */
  card: {
   
    margin: 15,
    borderRadius: 20,
    padding: 20,
  },

  title: {
    fontSize: 20,
    fontWeight: "600",
    textAlign: "center",
  },

  subtitle: {
    textAlign: "center",
    color: "#64748b",
    marginTop: 5,
    marginBottom: 15,
  },

  /* ✅ LIGHT INPUT (NOT PURE WHITE) */
  inputBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#ffffff",
    padding: 12,
    borderRadius: 12,
    marginBottom: 12,
  },

  input: {
    marginLeft: 10,
    flex: 1,
    color: "#000",
  },

 messageBox: {
  backgroundColor: "#ffffff", // light grey (different from card)
  borderRadius: 18,
  padding: 12,
  marginTop: 5,

  borderWidth: 1,
  borderColor: "#e2e8f0",

 
},

messageInput: {
  minHeight: 120, // 👈 bigger like design
  textAlignVertical: "top",
  color: "#000",
  paddingHorizontal: 5,
},

  sendBtn: {
    flexDirection: "row",
    alignSelf: "flex-end",
    backgroundColor: "#3b82f6",
    paddingHorizontal: 18,
    paddingVertical: 8,
    borderRadius: 20,
    marginTop: 10,
    alignItems: "center",
  },

  sendText: {
    color: "#fff",
    marginLeft: 5,
    fontWeight: "600",
  },

  footer: {
    textAlign: "center",
    color: "#64748b",
    marginTop: 20,
  },

  email: {
    textAlign: "center",
    color: "#2563eb",
    marginTop: 5,
    fontWeight: "600",
  },
});