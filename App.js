import React, { useState } from "react";
import {
  StyleSheet,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList
} from "react-native";

export default function App() {
  const [userInput, setUserInput] = useState("");
  const [list, setList] = useState([]);

  const addTask = () => {
    if (userInput.trim() !== "") {
      setList([
        ...list,
        { id: Date.now().toString(), text: userInput, completed: false }
      ]);
      setUserInput("");
    }
  };

  const deleteTask = (id) => {
    setList(list.filter((task) => task.id !== id));
  };

  const toggleTask = (id) => {
    setList(
      list.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>To-do List</Text>

      {/* Input + Add Button */}
      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          value={userInput}
          placeholder="Enter task"
          onChangeText={(text) => setUserInput(text)}
        />
        <TouchableOpacity style={styles.addButton} onPress={addTask}>
          <Text style={styles.addButtonText}>Add</Text>
        </TouchableOpacity>
      </View>

      {/* Task List */}
      <FlatList
        data={list}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.taskItem}>
            <Text
              style={[
                styles.taskText,
                item.completed && styles.taskTextDone,
              ]}
              onPress={() => toggleTask(item.id)}
            >
              {item.text}
            </Text>
            <TouchableOpacity onPress={() => deleteTask(item.id)}>
              <Text style={styles.deleteButton}>Delete</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#f9f9f9" },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 10 },
  inputRow: { flexDirection: "row", marginBottom: 10 },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 8,
    borderRadius: 5,
  },
  addButton: {
    backgroundColor: "#007AFF",
    paddingHorizontal: 12,
    justifyContent: "center",
    marginLeft: 5,
    borderRadius: 5,
  },
  addButtonText: { color: "#fff", fontWeight: "bold" },
  taskItem: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderColor: "#eee",
  },
  taskText: { flex: 1, fontSize: 16 },
  taskTextDone: { textDecorationLine: "line-through", color: "#888" },
  deleteButton: { marginLeft: 10, fontSize: 18 },
});
