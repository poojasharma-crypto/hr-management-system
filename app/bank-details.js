import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  ScrollView,
} from "react-native";
import { Ionicons, MaterialIcons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";

export default function BankDetails() {
  const router = useRouter();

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

            <Text style={styles.title}>Bank Details</Text>

            <TouchableOpacity   onPress={() => router.push('/add-bank-details')} style={styles.addMoreBtn}>
              <Ionicons name="add" size={16} color="#fff" />
              <Text style={styles.addMoreText}>Add More</Text>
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

        {/* TITLE */}
        <Text style={styles.sectionTitle}>Added Bank Accounts</Text>

        {/* BANK CARD */}
        <View style={styles.card}>
          <View style={styles.row}>
            <View style={styles.left}>
              <View style={[styles.iconBox, { backgroundColor: "#E3F2FD" }]}>
                <MaterialIcons name="account-balance" size={22} color="#2196F3" />
              </View>

              <View>
                <Text style={styles.bankName}>HDFC Bank</Text>
                <Text style={styles.subText}>Account # XXXX 1234</Text>
                <Text style={styles.subText}>IFSC Code: HDFC0001234</Text>
                <Text style={styles.subText}>Account Holder: Rahul Verma</Text>
              </View>
            </View>

            <View style={styles.primaryBadge}>
              <Text style={styles.primaryText}>Primary</Text>
            </View>
          </View>

          {/* ACTIONS */}
          <View style={styles.actionRow}>
            <TouchableOpacity style={styles.editBtn}>
              <Text style={styles.editText}>Edit</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.deleteBtn}>
              <Text style={styles.deleteText}>Delete</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* ADD BUTTON */}
        <TouchableOpacity  onPress={() => router.push('/add-bank-details')} style={styles.addBtn}>
          <Ionicons name="add" size={20} color="#fff" />
          <Text style={styles.addBtnText}>Add Bank Account</Text>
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
    paddingBottom: 65,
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

  addMoreBtn: {
    flexDirection: "row",
    backgroundColor: "rgba(255,255,255,0.25)",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
    alignItems: "center",
  },

  addMoreText: {
    color: "#fff",
    fontSize: 12,
    marginLeft: 4,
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
    alignItems: "center",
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

  card: {
    backgroundColor: "#fff",
    borderRadius: 14,
    padding: 14,
    marginBottom: 16,
    elevation: 3,
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  left: {
    flexDirection: "row",
  },

  iconBox: {
    width: 45,
    height: 45,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 10,
  },

  bankName: {
    fontSize: 15,
    fontWeight: "600",
  },

  subText: {
    fontSize: 12,
    color: "#666",
  },

  primaryBadge: {
    backgroundColor: "#E6F4EA",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
    alignSelf: "flex-start",
  },

  primaryText: {
    color: "#34A853",
    fontSize: 12,
  },

  actionRow: {
    flexDirection: "row",
    marginTop: 12,
  },

  editBtn: {
    backgroundColor: "#E3F2FD",
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 10,
    marginRight: 10,
  },

  editText: {
    color: "#2196F3",
    fontWeight: "500",
  },

  deleteBtn: {
    backgroundColor: "#FDECEA",
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 10,
  },

  deleteText: {
    color: "#E53935",
    fontWeight: "500",
  },

  addBtn: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#5B9DF9",
    padding: 14,
    borderRadius: 30,
    marginTop: 10,
  },

  addBtnText: {
    color: "#fff",
    marginLeft: 6,
    fontSize: 14,
    fontWeight: "500",
  },
});