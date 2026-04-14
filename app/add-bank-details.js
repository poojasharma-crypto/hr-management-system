import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  ScrollView,
  TextInput,
  Switch,
} from "react-native";
import { Ionicons, MaterialIcons, FontAwesome5 } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { useState } from "react";

export default function AddBankDetails() {
  const router = useRouter();

  const [bankName, setBankName] = useState("");
  const [accountNumber, setAccountNumber] = useState("");
  const [ifsc, setIfsc] = useState("");
  const [holderName, setHolderName] = useState("");
  const [isPrimary, setIsPrimary] = useState(false);

  const handleSave = () => {
    const data = {
      bankName,
      accountNumber,
      ifsc,
      holderName,
      isPrimary,
    };

    console.log("Saved:", data);

    router.back(); // go back after save
  };

  return (
    <View style={styles.container}>
      {/* HEADER */}
      <View style={styles.headerWrapper}>
        <LinearGradient colors={["#5B9DF9", "#8EBBFF"]} style={styles.header}>
          
          {/* TOP */}
          <View style={styles.topBar}>
            <TouchableOpacity onPress={() => router.back()}>
              <Ionicons name="arrow-back" size={22} color="#fff" />
            </TouchableOpacity>

            <Text style={styles.title}>Add Bank Account</Text>

            <TouchableOpacity style={styles.saveTopBtn} onPress={handleSave}>
              <Text style={styles.saveTopText}>Save</Text>
            </TouchableOpacity>
          </View>

          {/* IMAGE */}
          <Image
            source={require("../assets/images/bank-details.png")}
            style={styles.banner}
            resizeMode="cover"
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
            Manage your bank account details securely.
          </Text>
          <Ionicons name="chevron-forward" size={20} color="#888" />
        </View>

        <Text style={styles.sectionTitle}>Added Bank Accounts</Text>

        {/* FORM */}
        <View style={styles.formCard}>

          {/* BANK NAME */}
          <View style={styles.inputRow}>
            <MaterialIcons name="account-balance" size={20} color="#2196F3" />
            <View style={styles.inputBox}>
              <Text style={styles.label}>Bank Name</Text>
              <TextInput
                placeholder="Enter bank name"
                value={bankName}
                onChangeText={setBankName}
                style={styles.input}
              />
            </View>
          </View>

          {/* ACCOUNT NUMBER */}
          <View style={styles.inputRow}>
            <FontAwesome5 name="credit-card" size={18} color="#22c55e" />
            <View style={styles.inputBox}>
              <Text style={styles.label}>Account Number</Text>
              <TextInput
                placeholder="Enter account number"
                value={accountNumber}
                onChangeText={setAccountNumber}
                keyboardType="numeric"
                style={styles.input}
              />
            </View>
          </View>

          {/* IFSC */}
          <View style={styles.inputRow}>
            <Ionicons name="keypad" size={20} color="#3b82f6" />
            <View style={styles.inputBox}>
              <Text style={styles.label}>IFSC Code</Text>
              <TextInput
                placeholder="Enter IFSC code"
                value={ifsc}
                onChangeText={setIfsc}
                style={styles.input}
              />
            </View>
          </View>

          {/* HOLDER NAME */}
          <View style={styles.inputRow}>
            <Ionicons name="person" size={20} color="#0284c7" />
            <View style={styles.inputBox}>
              <Text style={styles.label}>Account Holder Name</Text>
              <TextInput
                placeholder="Enter account holder name"
                value={holderName}
                onChangeText={setHolderName}
                style={styles.input}
              />
            </View>
          </View>

          {/* SWITCH */}
          <View style={styles.switchRow}>
            <Text style={styles.switchText}>Set as Primary Account</Text>
            <Switch value={isPrimary} onValueChange={setIsPrimary} />
          </View>
        </View>

        {/* SAVE BUTTON */}
        <TouchableOpacity style={styles.saveBtn} onPress={handleSave}>
          <Text style={styles.saveBtnText}>Save</Text>
        </TouchableOpacity>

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
    paddingBottom: 38,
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

  saveTopBtn: {
    backgroundColor: "rgba(255,255,255,0.3)",
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 20,
  },

  saveTopText: {
    color: "#fff",
    fontSize: 12,
  },

  banner: {
    width: "100%",
    height: 200,
    marginTop: 20,
  },

  curve: {
    position: "absolute",
    bottom: -30,
    width: "100%",
    height: 80,
    backgroundColor: "#F3F6FB",
    borderTopLeftRadius: 50,
    borderTopRightRadius: 50,
  },

  content: {
    paddingHorizontal: 16,
    marginTop: 10,
  },

  infoCard: {
    backgroundColor: "#fff",
    borderRadius: 14,
    padding: 14,
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 16,
    elevation: 3,
  },

  infoText: {
    color: "#555",
    width: "85%",
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 10,
  },

  formCard: {
    backgroundColor: "#fff",
    borderRadius: 14,
    padding: 12,
    elevation: 3,
  },

  inputRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 14,
  },

  inputBox: {
    flex: 1,
    marginLeft: 10,
  },

  label: {
    fontSize: 12,
    color: "#555",
  },

  input: {
    backgroundColor: "#F1F5F9",
    borderRadius: 8,
    padding: 10,
    marginTop: 4,
  },

  switchRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 10,
  },

  switchText: {
    fontSize: 14,
  },

  saveBtn: {
    backgroundColor: "#5B9DF9",
    padding: 14,
    borderRadius: 30,
    marginTop: 20,
    alignItems: "center",
  },

  saveBtnText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
});