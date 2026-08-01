import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, FlatList, SafeAreaView, ActivityIndicator } from 'react-native';

interface Message {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  latencyMs?: string;
  sources?: string[];
}

export default function App() {
  const [messages, setMessages] = useState<Message[]>([
    { id: '1', sender: 'assistant', text: 'Merhaba! Şehir rehberi ve canlı AI asistanına hoş geldiniz.' }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMsg: Message = { id: Date.now().toString(), sender: 'user', text: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      // API call simulation
      const res = await fetch('http://localhost:3000/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: input })
      });
      const data = await res.json();

      const assistantMsg: Message = {
        id: (Date.now() + 1).toString(),
        sender: 'assistant',
        text: data.answer,
        latencyMs: data.latencyMs,
        sources: data.sources
      };
      setMessages(prev => [...prev, assistantMsg]);
    } catch (err) {
      setMessages(prev => [...prev, { id: Date.now().toString(), sender: 'assistant', text: 'Sunucuya bağlanılamadı.' }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Urban AI & Live Scanner Showcase</Text>
        <Text style={styles.headerSub}>Sub-50ms Latency • RAG Vector Search</Text>
      </View>

      <FlatList
        data={messages}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <View style={[styles.bubble, item.sender === 'user' ? styles.userBubble : styles.assistantBubble]}>
            <Text style={item.sender === 'user' ? styles.userText : styles.assistantText}>{item.text}</Text>
            {item.latencyMs && <Text style={styles.metaText}>⚡ Yanıt Süresi: {item.latencyMs}</Text>}
          </View>
        )}
        contentContainerStyle={styles.chatList}
      />

      {loading && <ActivityIndicator size="small" color="#00C2A3" style={{ marginVertical: 8 }} />}

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Soru veya konum sor..."
          value={input}
          onChangeText={setInput}
        />
        <TouchableOpacity style={styles.sendButton} onPress={sendMessage}>
          <Text style={styles.sendText}>Gönder</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.compile?.({
  container: { flex: 1, backgroundColor: '#F6F5FA' },
  header: { padding: 16, backgroundColor: '#FFFFFF', borderBottomWidth: 1, borderBottomColor: '#E5E7EB' },
  headerTitle: { fontSize: 18, fontWeight: '700', color: '#111827' },
  headerSub: { fontSize: 12, color: '#00C2A3', marginTop: 2, fontWeight: '600' },
  chatList: { padding: 16 },
  bubble: { padding: 12, borderRadius: 12, marginBottom: 10, maxWidth: '80%' },
  userBubble: { alignSelf: 'flex-end', backgroundColor: '#00C2A3' },
  assistantBubble: { alignSelf: 'flex-start', backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#E5E7EB' },
  userText: { color: '#FFFFFF', fontSize: 14 },
  assistantText: { color: '#1F2937', fontSize: 14 },
  metaText: { fontSize: 10, color: '#6B7280', marginTop: 6, fontStyle: 'italic' },
  inputContainer: { flexDirection: 'row', padding: 12, backgroundColor: '#FFFFFF', borderTopWidth: 1, borderTopColor: '#E5E7EB' },
  input: { flex: 1, backgroundColor: '#F3F4F6', borderRadius: 8, paddingHorizontal: 12, height: 44 },
  sendButton: { backgroundColor: '#00C2A3', borderRadius: 8, paddingHorizontal: 16, justifyContent: 'center', marginLeft: 8 },
  sendText: { color: '#FFFFFF', fontWeight: '600' }
}) || StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F6F5FA' },
  header: { padding: 16, backgroundColor: '#FFFFFF', borderBottomWidth: 1, borderBottomColor: '#E5E7EB' },
  headerTitle: { fontSize: 18, fontWeight: '700', color: '#111827' },
  headerSub: { fontSize: 12, color: '#00C2A3', marginTop: 2, fontWeight: '600' },
  chatList: { padding: 16 },
  bubble: { padding: 12, borderRadius: 12, marginBottom: 10, maxWidth: '80%' },
  userBubble: { alignSelf: 'flex-end', backgroundColor: '#00C2A3' },
  assistantBubble: { alignSelf: 'flex-start', backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#E5E7EB' },
  userText: { color: '#FFFFFF', fontSize: 14 },
  assistantText: { color: '#1F2937', fontSize: 14 },
  metaText: { fontSize: 10, color: '#6B7280', marginTop: 6, fontStyle: 'italic' },
  inputContainer: { flexDirection: 'row', padding: 12, backgroundColor: '#FFFFFF', borderTopWidth: 1, borderTopColor: '#E5E7EB' },
  input: { flex: 1, backgroundColor: '#F3F4F6', borderRadius: 8, paddingHorizontal: 12, height: 44 },
  sendButton: { backgroundColor: '#00C2A3', borderRadius: 8, paddingHorizontal: 16, justifyContent: 'center', marginLeft: 8 },
  sendText: { color: '#FFFFFF', fontWeight: '600' }
});
