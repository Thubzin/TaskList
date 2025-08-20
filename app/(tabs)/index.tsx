import React, { useState } from "react";
import { ScrollView } from "react-native";
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  FlatList,
  Alert,
} from "react-native";

type Task = {
  id: string;
  text: string;
  done: boolean;
};

export default function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [taskText, setTaskText] = useState<string>("");

  const addTask = () => {
    const trimmedText = taskText.trim();
    if (!trimmedText) {
      Alert.alert("Error", "Please enter a task");
      return;
    }
    const newTask: Task = {
      id: Date.now().toString(),
      text: trimmedText,
      done: false,
    };
    setTasks([...tasks, newTask]);
    setTaskText("");
  };

  const toggleTask = (id: string) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, done: !task.done } : task
      )
    );
  };

  const deleteTask = (id: string) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const renderTask = ({ item }: { item: Task }) => (
    <View style={styles.taskItem}>
      <TouchableOpacity onPress={() => toggleTask(item.id)}>
        <Text style={[styles.checkbox]}>{item.done ? "☑️" : "💡"}</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={() => toggleTask(item.id)} style={{ flex: 1 }}>
        <Text style={[styles.taskText, item.done && styles.taskTextDone]}>
          {item.text}
        </Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={() => deleteTask(item.id)}>
        <Text style={styles.deleteButton}>🚮</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <ScrollView contentContainerStyle={styles.container}>
   
      <Text style={styles.heading}>Add Tasks</Text>
      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          placeholder="Enter new task..."
          value={taskText}
          onChangeText={setTaskText}
        />
        <TouchableOpacity style={styles.addButton} onPress={addTask}>
          <Text style={{ color: "white", fontWeight: "bold" }}>Add Task</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id}
        renderItem={renderTask}
        contentContainerStyle={{ paddingBottom: 50 }}
      />
    
    </ScrollView>
  );
  
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#f9f9f9" },
  inputRow: { flexDirection: "row", marginBottom: 10 },
  input: {
    flex: 1,
    borderColor: "#ccc",
    borderWidth: 1,
    padding: 10,
    borderRadius: 5,
  },
   heading: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 15,
    color: "#333",
    alignSelf: "center",
  },
  addButton: {
    marginLeft: 5,
    backgroundColor: "#2196F3",
    paddingHorizontal: 15,
    justifyContent: "center",
    borderRadius: 5,
  },
  taskItem: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 5,
    paddingVertical: 5,
    paddingHorizontal: 5,
    backgroundColor: "#fff",
    borderRadius: 5,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 2,
    shadowOffset: { width: 0, height: 1 },
  },
  taskText: { fontSize: 16 },
  taskTextDone: { textDecorationLine: "line-through", color: "#888" },
  checkbox: { marginRight: 10, fontSize: 20 },
  deleteButton: { marginLeft: 10, fontSize: 20 },
});
