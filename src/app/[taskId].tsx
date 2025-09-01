import React from "react";
import { View, FlatList } from "react-native";
import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { ThemedButton } from "@/components/ThemedButton";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useDrizzleDb } from "@/db";
import { tasks, subtasks } from "@/db/schema";
import { eq } from "drizzle-orm";
import { useLiveQuery } from "drizzle-orm/expo-sqlite";

export default function TaskDetailScreen() {
  const { taskId } = useLocalSearchParams();
  const router = useRouter();
  const db = useDrizzleDb();

  const { data: taskData } = useLiveQuery(
    db
      .select()
      .from(tasks)
      .where(eq(tasks.id, Number(taskId)))
  );

  const { data: subtasksData } = useLiveQuery(
    db
      .select()
      .from(subtasks)
      .where(eq(subtasks.task_id, Number(taskId)))
  );

  const task = taskData?.[0];

  if (!task) {
    return (
      <ThemedView style={{ alignItems: "center", justifyContent: "center" }}>
        <ThemedText variant="primary" className="opacity-60">
          Task não encontrada.
        </ThemedText>
      </ThemedView>
    );
  }

  return (
    <ThemedView>
      <ThemedText variant="title" className="mb-2">
        {task.title}
      </ThemedText>
      <ThemedText variant="body" className="mb-6">
        {task.content}
      </ThemedText>
      <ThemedText variant="subtitle" className="mb-2">
        Subtasks
      </ThemedText>
      <FlatList
        data={subtasksData || []}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <View className="mb-2 bg-secondary rounded-lg p-3 border border-primary">
            <ThemedText variant="subtitle" className="mb-1 font-bold">
              {item.title}
            </ThemedText>
            <ThemedText variant="body">{item.content}</ThemedText>
          </View>
        )}
        ListEmptyComponent={
          <ThemedText variant="empty">Nenhuma subtask cadastrada.</ThemedText>
        }
      />
      <ThemedButton
        title="Editar Task"
        onPress={() =>
          router.push({
            pathname: "/modal",
            params: { edit: "true", taskId: String(task.id) },
          })
        }
        style={{ marginTop: 24 }}
      />
    </ThemedView>
  );
}
