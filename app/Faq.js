import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ImageBackground,
  Image,
  TextInput,
  ScrollView,
  SafeAreaView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";

export default function FAQ() {
  const router = useRouter();

  const faqList = [
    "How do I reset my password?",
    "How do I request time off?",
    "How does direct deposit work?",
    "Can I update my personal information?",
  ];

  return (
    <SafeAreaView style={styles.container}>
      
      <ScrollView showsVerticalScrollIndicator={false}>
        
        {/* HEADER WITH IMAGE */}
        <ImageBackground
          source={require("../assets/images/background.png")}
          style={styles.header}
        >
          {/* overlay for text visibility */}
          <View style={styles.overlay} />

          {/* TOP BAR */}
          <View style={styles.topRow}>
            <TouchableOpacity onPress={() => router.back()}>
              <Ionicons name="arrow-back" size={22} color="#fff" />
            </TouchableOpacity>

            <Text style={styles.title}>FAQs</Text>
            <View style={{ width: 22 }} />
          </View>

          {/* HEADER IMAGE */}
          <Image
            source={require("../assets/images/support.png")}
            style={styles.headerImage}
            resizeMode="contain"
          />
        </ImageBackground>

        {/* SEARCH */}
        <View style={styles.searchBox}>
          <Ionicons name="search" size={18} color="#888" />
          <TextInput
            placeholder="Search FAQs..."
            style={{ marginLeft: 10, flex: 1 }}
          />
        </View>

        {/* CONTENT */}
        <View style={styles.content}>
          <Text style={styles.sectionTitle}>
            Frequently Asked Questions
          </Text>

          {faqList.map((item, index) => (
            <TouchableOpacity key={index} style={styles.card}>
              
              <View style={styles.iconCircle}>
                <Ionicons name="help" size={18} color="#fff" />
              </View>

              <Text style={styles.question}>{item}</Text>

              <Ionicons name="chevron-forward" size={18} color="#999" />
            </TouchableOpacity>
          ))}

          <Text style={styles.viewAll}>View All</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#EEF2F7",
  },

  /* HEADER */
  header: {
    height: 230,
    paddingTop: 50,
    paddingHorizontal: 15,
  },

  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.25)",
  },

  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  title: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "600",
  },

  headerImage: {
    width: "100%",
    height: 120,
    marginTop: 15,
  },

  /* SEARCH */
  searchBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    marginHorizontal: 15,
    marginTop: -25,
    padding: 12,
    borderRadius: 25,
    elevation: 3,
  },

  /* CONTENT */
  content: {
    padding: 15,
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 10,
    color: "#333",
  },

  /* FAQ CARD */
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 15,
    marginBottom: 10,
    elevation: 2,
  },

  iconCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "#7C83FD",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 10,
  },

  question: {
    flex: 1,
    color: "#333",
  },

  viewAll: {
    textAlign: "center",
    marginTop: 10,
    color: "#4A90E2",
    fontWeight: "500",
  },
});