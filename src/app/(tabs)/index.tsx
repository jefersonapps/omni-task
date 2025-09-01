import React from "react";
import { View, Pressable, FlatList, StatusBar } from "react-native";
import { ThemedText } from "@/components/ThemedText";
import { useRouter } from "expo-router";
import { useDrizzleDb } from "@/db";
import { tasks } from "@/db/schema";
import { useLiveQuery } from "drizzle-orm/expo-sqlite";

export default function TaskListScreen() {
  const router = useRouter();
  const db = useDrizzleDb();

  const { data: taskData } = useLiveQuery(db.select().from(tasks));

  return (
    <View
      className="flex-1 bg-background px-4 py-6"
      style={{ paddingTop: StatusBar.currentHeight }}
    >
      <View className="flex-row items-center justify-between mb-6">
        <ThemedText variant="title">Minhas Tasks</ThemedText>
      </View>
      <FlatList
        data={taskData || []}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <Pressable
            className="mb-3 bg-secondary rounded-xl p-4 shadow-sm border border-primary"
            onPress={() =>
              router.push({
                pathname: `/[taskId]`,
                params: { taskId: String(item.id) },
              })
            }
          >
            <ThemedText variant="subtitle" className="mb-1">
              {item.title}
            </ThemedText>
            <ThemedText variant="body">{item.content}</ThemedText>
          </Pressable>
        )}
        ListEmptyComponent={
          <ThemedText variant="empty">Nenhuma task cadastrada.</ThemedText>
        }
      />
    </View>
  );
}
