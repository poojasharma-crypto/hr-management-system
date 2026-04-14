import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Image,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
  FlatList,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import * as ImagePicker from "expo-image-picker";

export default function Chat() {
  const router = useRouter();

  const [message, setMessage] = useState("");
  const [showEmoji, setShowEmoji] = useState(false);

  const emojis = ["😀", "😂", "😍", "👍", "🔥", "🙏"];

  const [messages, setMessages] = useState([
    {
      id: "1",
      text: "Hello! How can we help you today?",
      type: "bot",
      time: "9:41",
    },
    {
      id: "2",
      text: "I need help resetting my password",
      type: "user",
      time: "9:41",
    },
  ]);

  const sendMessage = () => {
    if (!message.trim()) return;

    const newMsg = {
      id: Date.now().toString(),
      text: message,
      type: "user",
      time: "Now",
    };

    setMessages([...messages, newMsg]);
    setMessage("");
  };

  const addEmoji = (emoji) => {
    setMessage(message + emoji);
  };

  const openCamera = async () => {
    const permission = await ImagePicker.requestCameraPermissionsAsync();

    if (!permission.granted) {
      alert("Camera permission required");
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 1,
    });

    if (!result.canceled) {
      const newMsg = {
        id: Date.now().toString(),
        text: "📷 Photo sent",
        type: "user",
        time: "Now",
      };

      setMessages([...messages, newMsg]);
    }
  };

  const renderItem = ({ item }) => {
    const isUser = item.type === "user";

    return (
      <View
        style={[
          styles.messageRow,
          { justifyContent: isUser ? "flex-end" : "flex-start" },
        ]}
      >
        <View
          style={[
            styles.bubble,
            isUser ? styles.userBubble : styles.botBubble,
          ]}
        >
          <Text
            style={[
              styles.messageText,
              { color: isUser ? "#fff" : "#333" },
            ]}
          >
            {item.text}
          </Text>

          <Text style={styles.time}>{item.time}</Text>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >

        {/* HEADER */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={22} color="#fff" />
          </TouchableOpacity>

          <Text style={styles.headerTitle}>Chat with Us</Text>
          <View style={{ width: 22 }} />
        </View>

        {/* BOT */}
     

        {/* CHAT */}
        <FlatList
          data={messages}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          contentContainerStyle={{ padding: 15 }}
        />

        {/* EMOJI BOX */}
        {showEmoji && (
          <View style={styles.emojiBox}>
            {emojis.map((e, i) => (
              <TouchableOpacity key={i} onPress={() => addEmoji(e)}>
                <Text style={styles.emoji}>{e}</Text>
              </TouchableOpacity>
            ))}
          </View>
        )}

        {/* INPUT BAR */}
        <View style={styles.inputBar}>
          <TouchableOpacity onPress={() => setShowEmoji(!showEmoji)}>
            <Ionicons name="happy-outline" size={22} color="#555" />
          </TouchableOpacity>

          <TextInput
            placeholder="Type a message..."
            value={message}
            onChangeText={setMessage}
            style={styles.input}
          />

          <TouchableOpacity onPress={openCamera}>
            <Ionicons name="camera-outline" size={22} color="#555" />
          </TouchableOpacity>

          <TouchableOpacity style={styles.sendBtn} onPress={sendMessage}>
            <Ionicons name="paper-plane" size={18} color="#fff" />
          </TouchableOpacity>
        </View>

      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F7FB",
  },

  header: {
    backgroundColor: "#4A90E2",
    paddingTop: 50,
    paddingBottom: 15,
    paddingHorizontal: 15,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  headerTitle: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "600",
  },

  botSection: {
    alignItems: "center",
    marginTop: 10,
  },

  botImage: {
    width: 100,
    height: 100,
  },

  online: {
    color: "#888",
    marginTop: 5,
  },

  messageRow: {
    flexDirection: "row",
    marginBottom: 10,
  },

  bubble: {
    maxWidth: "75%",
    padding: 12,
    borderRadius: 15,
  },

  botBubble: {
    backgroundColor: "#fff",
  },

  userBubble: {
    backgroundColor: "#4CAF50",
  },

  messageText: {
    fontSize: 14,
  },

  time: {
    fontSize: 10,
    color: "#999",
    marginTop: 5,
    alignSelf: "flex-end",
  },

  inputBar: {
    flexDirection: "row",
    alignItems: "center",
    padding: 10,
    margin: 10,
    borderRadius: 25,
    backgroundColor: "#fff",
  },

  input: {
    flex: 1,
    marginHorizontal: 10,
  },

  sendBtn: {
    backgroundColor: "#3b82f6",
    padding: 10,
    borderRadius: 20,
  },

  emojiBox: {
    flexDirection: "row",
    flexWrap: "wrap",
    padding: 10,
    backgroundColor: "#fff",
  },

  emoji: {
    fontSize: 24,
    margin: 5,
  },
});