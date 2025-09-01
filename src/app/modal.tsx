import React, { useState, useEffect } from "react";
import { eq } from "drizzle-orm";
import { View, TextInput, Pressable, FlatList } from "react-native";
import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { ThemedButton } from "@/components/ThemedButton";
import { useRouter, useLocalSearchParams } from "expo-router";
import { useDrizzleDb } from "@/db";
import { tasks, subtasks } from "@/db/schema";

type SubtaskInput = { title: string; content: string };

export default function AddTaskModal() {
  const router = useRouter();
  const db = useDrizzleDb();

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [subtaskTitle, setSubtaskTitle] = useState("");
  const [subtaskContent, setSubtaskContent] = useState("");
  const [subtasksList, setSubtasksList] = useState<SubtaskInput[]>([]);

  function addSubtask() {
    if (subtaskTitle && subtaskContent) {
      setSubtasksList([
        ...subtasksList,
        { title: subtaskTitle, content: subtaskContent },
      ]);
      setSubtaskTitle("");
      setSubtaskContent("");
    }
  }

  const params = useLocalSearchParams();
  const isEdit = params.edit === "true" && params.taskId;
  const editTaskId = isEdit ? Number(params.taskId) : undefined;

  useEffect(() => {
    async function fetchTask() {
      if (isEdit && editTaskId) {
        const taskRes = await db
          .select()
          .from(tasks)
          .where(eq(tasks.id, editTaskId));
        const subRes = await db
          .select()
          .from(subtasks)
          .where(eq(subtasks.task_id, editTaskId));
        if (taskRes[0]) {
          setTitle(taskRes[0].title);
          setContent(taskRes[0].content);
        }
        setSubtasksList(
          subRes.map((s) => ({ title: s.title, content: s.content }))
        );
      }
    }
    fetchTask();
  }, [isEdit, editTaskId]);

  async function saveTask() {
    if (!title || !content) return;
    let id = editTaskId;
    if (isEdit && id) {
      await db.update(tasks).set({ title, content }).where(eq(tasks.id, id));
      await db.delete(subtasks).where(eq(subtasks.task_id, id));
      for (const sub of subtasksList) {
        await db
          .insert(subtasks)
          .values({ task_id: id, title: sub.title, content: sub.content });
      }
    } else {
      const result = await db
        .insert(tasks)
        .values({ title, content, list_id: 1 })
        .returning();
      id = result[0]?.id;
      if (id) {
        for (const sub of subtasksList) {
          await db
            .insert(subtasks)
            .values({ task_id: id, title: sub.title, content: sub.content });
        }
      }
    }
    router.back();
  }

  return (
    <ThemedView>
      <ThemedText variant="title" className="mb-4">
        {isEdit ? "Editar Task" : "Nova Task"}
      </ThemedText>
      <TextInput
        className="border border-primary rounded-lg px-4 py-3 mb-3 text-base bg-white text-black"
        placeholder="Título"
        value={title}
        onChangeText={setTitle}
        placeholderTextColor={"#888"}
        selectionColor="#2563eb"
      />
      <TextInput
        className="border border-primary rounded-lg px-4 py-3 mb-3 text-base bg-white text-black"
        placeholder="Conteúdo"
        value={content}
        onChangeText={setContent}
        placeholderTextColor={"#888"}
        selectionColor="#2563eb"
      />
      <ThemedText variant="subtitle" className="mb-2 mt-2">
        Subtasks
      </ThemedText>
      <View className="flex-row items-center mb-3 gap-2">
        <TextInput
          className="flex-1 border border-primary rounded-lg px-3 py-2 text-base bg-white text-black"
          placeholder="Título da subtask"
          value={subtaskTitle}
          onChangeText={setSubtaskTitle}
          placeholderTextColor={"#888"}
          selectionColor="#2563eb"
        />
        <TextInput
          className="flex-1 border border-primary rounded-lg px-3 py-2 text-base bg-white text-black"
          placeholder="Conteúdo da subtask"
          value={subtaskContent}
          onChangeText={setSubtaskContent}
          placeholderTextColor={"#888"}
          selectionColor="#2563eb"
        />
        <Pressable
          className="bg-primary rounded-lg px-3 py-2 items-center justify-center active:opacity-80"
          onPress={addSubtask}
        >
          <ThemedText variant="button" className="text-lg font-bold">
            +
          </ThemedText>
        </Pressable>
      </View>
      <FlatList
        data={subtasksList}
        keyExtractor={(_, idx) => String(idx)}
        renderItem={({ item }) => (
          <View className="mb-2 bg-secondary rounded-lg p-3 border border-primary">
            <ThemedText variant="subtitle" className="mb-1 font-bold">
              {item.title}
            </ThemedText>
            <ThemedText variant="body">{item.content}</ThemedText>
          </View>
        )}
        ListEmptyComponent={
          <ThemedText variant="empty">Nenhuma subtask adicionada.</ThemedText>
        }
        style={{ marginBottom: 16 }}
      />
      <View className="flex-row gap-3 mt-6">
        <ThemedButton
          title={isEdit ? "Salvar Edição" : "Salvar"}
          onPress={saveTask}
          style={{ flex: 1, marginRight: 8 }}
        />
        <ThemedButton
          title="Cancelar"
          variant="secondary"
          onPress={() => router.back()}
          style={{ flex: 1 }}
        />
      </View>
    </ThemedView>
  );
}
