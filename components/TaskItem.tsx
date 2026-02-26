import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, useColorScheme } from 'react-native';
import { Colors } from '@/constants/theme';
import { Task } from '@/hooks/useTask';

interface TaskItemProps {
  task: Task;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export default function TaskItem({ task, onToggle, onDelete }: TaskItemProps) {
  const colorScheme = useColorScheme();
  const theme = colorScheme === 'dark' ? Colors.dark : Colors.light;

  return (
    <View style={[
      styles.container, 
      { backgroundColor: theme.cardBackground, borderColor: theme.borderColor }
    ]}>
      <TouchableOpacity style={styles.textContainer} onPress={() => onToggle(task.id)}>
        <Text style={[
          styles.text,
          { color: theme.text },
          task.completed && { textDecorationLine: 'line-through', color: theme.completedText }
        ]}>
          {task.text}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity 
        style={[styles.deleteButton, { backgroundColor: theme.danger }]} 
        onPress={() => onDelete(task.id)}
      >
        <Text style={styles.deleteText}>Delete</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    padding: 15,
    borderRadius: 8,
    borderWidth: 1,
    marginBottom: 10,
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  textContainer: {
    flex: 1,
  },
  text: {
    fontSize: 16,
  },
  deleteButton: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 6,
    marginLeft: 10,
  },
  deleteText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});