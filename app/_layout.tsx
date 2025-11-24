import React, { useState } from "react";
import {
  View,
  Text,
  Modal,
  Button,
  StyleSheet,
  Image,
  TouchableOpacity,
  Pressable,
  TouchableWithoutFeedback,
  TextInput
} from "react-native";

const data = [
  { id: "1", name: "Alice" },
  { id: "2", name: "Roman" }
];

export default function HomeScreen() {
  const [modalVisible, setModalVisible] = useState(false);
  const [name, setName] = useState("");

  return (
    <View style={styles.card}>
      <Image
        source={{
          uri:
            "https://png.pngtree.com/png-vector/20191101/ourmid/pngtree-cartoon-color-simple-male-avatar-png-image_1934459.jpg"
        }}
        style={styles.avatar}
      />

      <Text style={styles.name}>Max</Text>
      <Text style={styles.text}>React Native Developer</Text>

      <TextInput style={styles.input} placeholder="Enter something.." value={name} onChangeText={setName} ></TextInput>

      <TouchableOpacity style={styles.btn}>
        <Text style={styles.btnText}>Follow</Text>
      </TouchableOpacity>

      <Pressable
        style={({ pressed }) => [
          styles.button,
          pressed && { backgroundColor: "#aaa" }
        ]}
        onPress={() => alert("Натиснуто кнопку")}
      >
        <Text style={styles.text}>Натисни мене</Text>
      </Pressable>

      {/* КНОПКА ДЛЯ МОДАЛКИ */}
      <Button title="Modal window open" onPress={() => setModalVisible(true)} />

      {/* МОДАЛКА */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <TouchableWithoutFeedback onPress={() => setModalVisible(false)}>
          <View style={styles.containerModal}>
            <View style={styles.contentModal}>
              <Text>This is modal window</Text>

              <Button title="Close" onPress={() => setModalVisible(false)} />
            </View>
          </View>
        </TouchableWithoutFeedback>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  input: {
    height: 40,
    borderColor: "gray",
    borderWidth: 1,
    marginTop: 15,
    paddingHorizontal: 10,
    width: "80%",
    borderRadius: 10,
    backgroundColor: "#fff"
  },
  modalBtn: {
    marginTop: 15,
    backgroundColor: "#1a73e8",
    paddingVertical: 8,
    paddingHorizontal: 20,
    borderRadius: 20
  },
  containerModal: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.5)"
  },
  contentModal: {
    width: "80%",
    padding: 20,
    backgroundColor: "#fff",
    borderRadius: 10,
    alignItems: "center",
    elevation: 10
  },
  card: {
    padding: 20,
    backgroundColor: "#726f6fff",
    alignItems: "center",
    borderRadius: 15
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50
  },
  name: {
    fontSize: 20,
    fontWeight: "bold",
    marginTop: 10
  },
  text: {
    color: "#c22727ff",
    marginTop: 5
  },
  btn: {
    marginTop: 15,
    backgroundColor: "#1a73e8",
    paddingVertical: 8,
    paddingHorizontal: 20,
    borderRadius: 20
  },
  btnText: {
    color: "#fff",
    fontWeight: "bold"
  },
  button: {
    backgroundColor: "#2196F3",
    padding: 12,
    borderRadius: 8,
    marginTop: 50
  }
});
