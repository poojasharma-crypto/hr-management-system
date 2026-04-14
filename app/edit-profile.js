import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Image,
  ImageBackground,
  Platform
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";
import { useState } from "react";
import { useRouter } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";

export default function EditProfile() {
  const router = useRouter();

  const [location, setLocation] = useState("New Delhi, India");
  const [image, setImage] = useState(null);
  const [name, setName] = useState("Rahul Verma");
  const [phone, setPhone] = useState("+91 98765 43210");
  const [email, setEmail] = useState("rahul.verma@email.com");
  const [gender, setGender] = useState("Male");
  const [showGender, setShowGender] = useState(false);

  const pickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      quality: 1,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  return (
    <View style={styles.container}>

      {/* HEADER */}
      <ImageBackground
        source={require("../assets/images/background.png")}
        style={styles.header}
      >
        <LinearGradient
          colors={["rgba(59,130,246,0.8)", "rgba(59,130,246,0.3)"]}
          style={styles.overlay}
        />

        <View style={styles.headerTop}>
          <TouchableOpacity onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={24} color="#fff" />
          </TouchableOpacity>

          <Text style={styles.headerTitle}>Edit Profile</Text>

         <TouchableOpacity
  style={styles.saveBtn}
  onPress={() => router.back()}
>
  <Text style={styles.saveText}>Save</Text>
</TouchableOpacity>
        </View>

        <View style={styles.profileRow}>
          <Image
            source={
              image
                ? { uri: image }
                : require("../assets/images/men.png")
            }
            style={styles.avatar}
          />

          <View style={{ flex: 1 }}>
            <Text style={styles.name}>{name}</Text>
            <View style={styles.empRow}>
              <Text style={styles.empId}>EMP10234</Text>
              <Text style={styles.active}>Active</Text>
            </View>
          </View>

          <TouchableOpacity style={styles.uploadBox} onPress={pickImage}>
            <Ionicons name="camera" size={24} color="#3b82f6" />
            <Text style={styles.uploadText}>Upload Photo</Text>
          </TouchableOpacity>
        </View>
      </ImageBackground>

      {/* ✅ MAIN FIX */}
      <KeyboardAwareScrollView
        enableOnAndroid={true}
        extraScrollHeight={20}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 60 }}
      >
        <View style={styles.card}>

          <Text style={styles.labelTop}>Full Name</Text>
          <TextInput value={name} onChangeText={setName} style={styles.input} />

          <Text style={styles.labelTop}>Phone Number</Text>
          <TextInput value={phone} onChangeText={setPhone} style={styles.input} />

          <Text style={styles.labelTop}>Email Address</Text>
          <TextInput value={email} onChangeText={setEmail} style={styles.input} />

          {Info("briefcase", "Designation", "Software Engineer")}
          {Info("business", "Department", "IT Department")}
          {Info("calendar", "Date of Joining", "01 Jan, 2020")}

          {/* GENDER */}
          <Text style={styles.labelTop}>Gender</Text>
          <TouchableOpacity
            style={styles.input}
            onPress={() => setShowGender(!showGender)}
          >
            <Text>{gender}</Text>
          </TouchableOpacity>

          {showGender && (
            <View style={styles.dropdown}>
              {["Male", "Female", "Other"].map((item) => (
                <TouchableOpacity
                  key={item}
                  style={styles.dropdownItem}
                  onPress={() => {
                    setGender(item);
                    setShowGender(false);
                  }}
                >
                  <Text>{item}</Text>
                </TouchableOpacity>
              ))}
            </View>
          )}

          <Text style={styles.labelTop}>Location</Text>
          <TextInput
            value={location}
            onChangeText={setLocation}
            style={styles.input}
          />
        </View>

        {/* BUTTONS */}
        <View style={styles.buttonRow}>
          <TouchableOpacity
            style={styles.cancelBtn}
            onPress={() => router.back()}
          >
            <Text style={styles.cancelText}>Cancel</Text>
          </TouchableOpacity>

         <TouchableOpacity
  style={styles.updateBtn}
  onPress={() => router.back()}
>
  <Text style={styles.updateText}>Update</Text>
</TouchableOpacity>
        </View>

      </KeyboardAwareScrollView>
    </View>
  );
}

/* INFO */
const Info = (icon, label, value) => (
  <View style={styles.infoItem}>
    <Ionicons name={icon} size={20} color="#3b82f6" />
    <Text style={styles.infoLabel}>{label}</Text>
    <Text style={styles.infoValue}>{value}</Text>
  </View>
);

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#eef2f7" },

  header: {
    height: 230,
    paddingTop: 40,
    paddingHorizontal: 16,
  },

  overlay: { ...StyleSheet.absoluteFillObject },

  headerTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  headerTitle: { color: "#fff", fontSize: 20, fontWeight: "600" },

  saveBtn: {
    backgroundColor: "#fff",
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 20,
  },

  saveText: { color: "#3b82f6", fontWeight: "600" },

  profileRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 25,
  },

  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginRight: 15,
    borderWidth: 3,
    borderColor: "#fff",
  },

  name: { fontSize: 18, fontWeight: "600" },

  empRow: { flexDirection: "row", marginTop: 5 },

  empId: { marginRight: 8, color: "#666" },

  active: {
    backgroundColor: "#22c55e",
    color: "#fff",
    paddingHorizontal: 8,
    borderRadius: 10,
    fontSize: 12,
  },

  uploadBox: {
    borderWidth: 1,
    borderStyle: "dashed",
    padding: 10,
    borderRadius: 12,
    alignItems: "center",
  },

  card: {
    backgroundColor: "#fff",
    margin: 16,
    borderRadius: 20,
    padding: 16,
    marginTop: -12,
  },

  labelTop: { fontSize: 13, color: "#666", marginTop: 10 },

  input: {
    borderWidth: 1,
    borderColor: "#e2e8f0",
    borderRadius: 12,
    padding: 12,
    marginBottom: 10,
    backgroundColor: "#f8fafc",
  },

  infoItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    borderBottomWidth: 0.5,
  },

  infoLabel: { flex: 1, marginLeft: 10 },

  infoValue: { fontWeight: "500" },

  dropdown: {
    backgroundColor: "#fff",
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#ddd",
    marginBottom: 10,
  },

  dropdownItem: { padding: 12 },

  buttonRow: { flexDirection: "row", margin: 16 },

  cancelBtn: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#3b82f6",
    padding: 14,
    borderRadius: 14,
    marginRight: 10,
    alignItems: "center",
  },

  cancelText: { color: "#3b82f6", fontWeight: "600" },

  updateBtn: {
    flex: 1,
    backgroundColor: "#3b82f6",
    padding: 14,
    borderRadius: 14,
    alignItems: "center",
  },

  updateText: { color: "#fff", fontWeight: "600" },
});