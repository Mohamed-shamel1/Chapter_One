import React from 'react';
import { View, Text, StyleSheet, FlatList, useColorScheme, SafeAreaView } from 'react-native';

import TaskInput from '@/components/TaskInput';
import TaskItem from '@/components/TaskItem';

import { useTasks } from '@/hooks/useTask';
import { Colors } from '@/constants/theme';

export default function HomeScreen() {
  const { tasks, addTask, toggleComplete, deleteTask } = useTasks();
  
  const colorScheme = useColorScheme();
  const theme = colorScheme === 'dark' ? Colors.dark : Colors.light;

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={styles.content}>
        <Text style={[styles.title, { color: theme.text }]}>Task Manager</Text>
        
        <TaskInput onAddTask={addTask} />

        <FlatList
          data={tasks}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <TaskItem 
              task={item} 
              onToggle={toggleComplete} 
              onDelete={deleteTask} 
            />
          )}
          style={styles.list}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    paddingTop: 40,
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  list: {
    flex: 1,
  },
});