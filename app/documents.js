import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  ScrollView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import * as DocumentPicker from "expo-document-picker";
import { useState } from "react";

export default function Documents() {
  const router = useRouter();
  const [resume, setResume] = useState(null);

  // 🔥 FILE PICKER
  const pickDocument = async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: "*/*",
        copyToCacheDirectory: true,
      });

      if (result.assets && result.assets.length > 0) {
        const file = result.assets[0];
        setResume(file);
        console.log("File:", file);
      }
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <View style={styles.container}>
      {/* HEADER */}
      <View style={styles.headerWrapper}>
        <LinearGradient colors={["#5B9DF9", "#8EBBFF"]} style={styles.header}>
          
          {/* TOP BAR */}
          <View style={styles.topBar}>
            <TouchableOpacity onPress={() => router.back()}>
              <Ionicons name="arrow-back" size={22} color="#fff" />
            </TouchableOpacity>

            <Text style={styles.title}>Documents</Text>

            {/* 🔥 TOP UPLOAD */}
            <TouchableOpacity style={styles.uploadBtn} onPress={pickDocument}>
              <Ionicons name="add" size={16} color="#fff" />
              <Text style={styles.uploadText}>Upload</Text>
            </TouchableOpacity>
          </View>

          {/* IMAGE */}
          <Image
            source={require("../assets/images/documents.png")}
            style={styles.banner}
            resizeMode="contain"
          />
        </LinearGradient>

        {/* CURVE */}
        <View style={styles.curve} />
      </View>

      {/* BODY */}
      <ScrollView contentContainerStyle={styles.content}>
        
        {/* INFO */}
        <View style={styles.infoCard}>
          <Text style={styles.infoText}>
            Upload and manage your important documents securely.
          </Text>
          <Ionicons name="chevron-forward" size={20} color="#888" />
        </View>

        {/* AADHAAR */}
        <View style={styles.card}>
          <View style={styles.row}>
            <View style={styles.left}>
              <View style={[styles.iconBox, { backgroundColor: "#E6F4EA" }]}>
                <Ionicons name="card" size={20} color="#34A853" />
              </View>

              <View>
                <Text style={styles.titleText}>Aadhaar Card</Text>
                <Text style={styles.subText}>
                  Submitted on: Feb 15, 2024
                </Text>
              </View>
            </View>

            <View style={styles.right}>
              <View style={styles.verified}>
                <Text style={styles.verifiedText}>Verified</Text>
              </View>
              <Ionicons name="chevron-forward" size={18} color="#aaa" />
            </View>
          </View>
        </View>

        {/* RESUME */}
        <View style={styles.card}>
          <View style={styles.row}>
            <View style={styles.left}>
              <View style={[styles.iconBox, { backgroundColor: "#FFF3E0" }]}>
                <Ionicons name="document-text" size={20} color="#FB8C00" />
              </View>

              <View>
                <Text style={styles.titleText}>Resume</Text>
                <Text style={styles.subText}>
                  {resume ? resume.name : "Not Uploaded"}
                </Text>
              </View>
            </View>

            {/* 🔥 RESUME UPLOAD */}
            <TouchableOpacity
              style={styles.uploadSmall}
              onPress={pickDocument}
            >
              <Text style={styles.uploadSmallText}>
                {resume ? "Uploaded" : "Upload"}
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={{ height: 100 }} />
      </ScrollView>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F3F6FB",
  },

  headerWrapper: {
    position: "relative",
  },

  header: {
    paddingTop: 50,
    paddingBottom: 45,
    paddingHorizontal: 16,
  },

  topBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  title: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "600",
  },

  uploadBtn: {
    flexDirection: "row",
    backgroundColor: "rgba(255,255,255,0.25)",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
    alignItems: "center",
  },

  uploadText: {
    color: "#fff",
    fontSize: 12,
    marginLeft: 4,
  },

  banner: {
    width: "100%",
    height: 200,
    marginTop: -4,
  },

  curve: {
    position: "absolute",
    bottom: -10,
    width: "100%",
    height: 80,
    backgroundColor: "#F3F6FB",
    borderTopLeftRadius: 50,
    borderTopRightRadius: 50,
  },

  content: {
    paddingHorizontal: 16,
    marginTop: 1,
  },

  infoCard: {
    backgroundColor: "#fff",
    borderRadius: 14,
    padding: 14,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
    elevation: 3,
  },

  infoText: {
    color: "#555",
    width: "85%",
  },

  card: {
    backgroundColor: "#fff",
    borderRadius: 14,
    padding: 14,
    marginBottom: 14,
    elevation: 3,
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  left: {
    flexDirection: "row",
    alignItems: "center",
  },

  iconBox: {
    width: 42,
    height: 42,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 10,
  },

  titleText: {
    fontSize: 15,
    fontWeight: "600",
  },

  subText: {
    fontSize: 12,
    color: "#888",
  },

  right: {
    flexDirection: "row",
    alignItems: "center",
  },

  verified: {
    backgroundColor: "#E6F4EA",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
    marginRight: 6,
  },

  verifiedText: {
    color: "#34A853",
    fontSize: 12,
    fontWeight: "500",
  },

  uploadSmall: {
    backgroundColor: "#5B9DF9",
    paddingHorizontal: 18,
    paddingVertical: 7,
    borderRadius: 20,
  },

  uploadSmallText: {
    color: "#fff",
    fontSize: 12,
  },
});