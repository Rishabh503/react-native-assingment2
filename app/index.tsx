import React, { useMemo, useState } from "react";
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  FlatList,
  TextInput,
  Pressable,
  Switch,
  useColorScheme,
  useWindowDimensions,
  KeyboardAvoidingView,
  Platform,
  ImageBackground,
} from "react-native";

export default function App() {
  const systemTheme = useColorScheme();
  const [darkMode, setDarkMode] = useState(systemTheme === "dark");

  const { width } = useWindowDimensions();
  const isTablet = width > 700;

  const [currentView, setCurrentView] = useState("list");

  const [selectedNote, setSelectedNote] = useState(null);

  const [search, setSearch] = useState("");

  const [notes, setNotes] = useState([
    {
      id: "1",
      title: "React Native Assignment",
      content:
        "Build a clean notes app UI using React Native and Expo.",
      date: "12 May 2026",
    },
    {
      id: "2",
      title: "Shopping List",
      content: "Milk, Bread, Fruits, Coffee and Snacks.",
      date: "10 May 2026",
    },
    {
      id: "3",
      title: "Hackathon Ideas",
      content:
        "Create an AI productivity app for students and teams.",
      date: "8 May 2026",
    },
    {
  id: "4",
  title: "College Meeting",
  content:
    "Discuss sponsorship plans and event execution timeline for the upcoming fest.",
  date: "5 May 2026",
},
{
  id: "5",
  title: "Daily Goals",
  content:
    "Complete React Native assignment, practice DSA, and revise DBMS indexing.",
  date: "3 May 2026",
},
{
  id: "6",
  title: "Travel Ideas",
  content:
    "Plan a short trip with friends after semester exams are completed.",
  date: "1 May 2026",
},
{
  id: "7",
  title: "Project Features",
  content:
    "Add authentication, dark mode, profile page, and real-time notifications.",
  date: "28 April 2026",
},
{
  id: "8",
  title: "Cricket Practice",
  content:
    "Focus on batting drills, fitness training, and match simulations this week.",
  date: "24 April 2026",
},
  ]);

  const [editTitle, setEditTitle] = useState("");
  const [editContent, setEditContent] = useState("");

const filteredNotes = useMemo(() => {
  return notes.filter((note) =>
    note.title.toLowerCase().includes(search.toLowerCase())
  );
}, [notes, search]);

  const colors = darkMode
    ? {
        bg: "#121212",
        card: "#1E1E1E",
        text: "#FFFFFF",
        subText: "#A1A1AA",
        border: "#2E2E2E",
        primary: "#22C55E",
        input: "#181818",
      }
    : {
        bg: "#F5F7F6",
        card: "#FFFFFF",
        text: "#111827",
        subText: "#6B7280",
        border: "#E5E7EB",
        primary: "#16A34A",
        input: "#FFFFFF",
      };

  const styles = createStyles(colors, isTablet);

  const openNote = (note) => {
    setSelectedNote(note);
    setEditTitle(note.title);
    setEditContent(note.content);
    setCurrentView("editor");
  };

const handleSave = () => {
  if (!selectedNote) return;

  setNotes((prev) =>
    prev.map((n) =>
      n.id === selectedNote.id
        ? {
            ...n,
            title: editTitle.trim(),
            content: editContent.trim(),
          }
        : n
    )
  );

  setSelectedNote({
    ...selectedNote,
    title: editTitle.trim(),
    content: editContent.trim(),
  });

  setCurrentView("list");
};

  return (
    <SafeAreaView style={styles.container}>
      {/* VIEW 1 */}

      {currentView === "list" && (
        <View style={styles.screen}>
          <View style={styles.headerRow}>
            <Text style={styles.heading}>My Notes</Text>

            <View style={styles.switchRow}>
              <Text style={styles.switchText}>
                {darkMode ? "Dark" : "Light"}
              </Text>

              <Switch value={darkMode} onValueChange={setDarkMode} />
            </View>
          </View>

          <TextInput
            placeholder="Search notes..."
            placeholderTextColor={colors.subText}
            value={search}
            onChangeText={setSearch}
            style={styles.searchInput}
          />

          <FlatList
            data={filteredNotes}
            keyExtractor={(item) => item.id}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.listContainer}
            renderItem={({ item }) => (
              <Pressable
                style={StyleSheet.compose(styles.card, {
                  borderColor: colors.border,
                })}
                onPress={() => openNote(item)}
              >
                <Text style={styles.noteTitle}>{item.title}</Text>

                <Text numberOfLines={2} style={styles.notePreview}>
                  {item.content}
                </Text>

                <Text style={styles.noteDate}>{item.date}</Text>
              </Pressable>
            )}
          />
        </View>
      )}

      {/* VIEW 2 */}

      {currentView === "editor" && (
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          style={styles.screen}
        >
          <ImageBackground
            source={{
              uri: "https://images.unsplash.com/photo-1517842645767-c639042777db?q=80&w=1200&auto=format&fit=crop",
            }}
            style={styles.imageHeader}
            imageStyle={styles.imageStyle}
          >
            <View style={styles.overlay}>
              <Text style={styles.editorHeading}>Edit Note</Text>
            </View>
          </ImageBackground>

          <View style={styles.editorContainer}>
            <TextInput
              value={editTitle}
              onChangeText={setEditTitle}
              placeholder="Enter title..."
              placeholderTextColor={colors.subText}
              style={styles.titleInput}
            />

            <TextInput
              value={editContent}
              onChangeText={setEditContent}
              placeholder="Write note..."
              placeholderTextColor={colors.subText}
              multiline
              textAlignVertical="top"
              style={StyleSheet.flatten([
                styles.contentInput,
                {
                  minHeight: isTablet ? 260 : 220,
                },
              ])}
            />

            <View style={styles.buttonRow}>
              <Pressable
                style={styles.backButton}
                onPress={() => setCurrentView("list")}
              >
                <Text style={styles.backButtonText}>Back</Text>
              </Pressable>

              <Pressable style={styles.saveButton} onPress={handleSave}>
                <Text style={styles.buttonText}>Save</Text>
              </Pressable>
            </View>
          </View>
        </KeyboardAvoidingView>
      )}
    </SafeAreaView>
  );
}

const createStyles = (colors, isTablet) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.bg,
    },

    screen: {
      flex: 1,
      padding: isTablet ? 24 : 16,
    },

    headerRow: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: 20,
    },

    heading: {
      fontSize: isTablet ? 34 : 28,
      fontWeight: "700",
      color: colors.text,
    },

    switchRow: {
      flexDirection: "row",
      alignItems: "center",
      gap: 8,
    },

    switchText: {
      color: colors.text,
      fontSize: 14,
    },

    searchInput: {
      backgroundColor: colors.input,
      borderWidth: 1,
      borderColor: colors.border,
      borderRadius: 14,
      paddingHorizontal: 16,
      paddingVertical: 12,
      fontSize: 15,
      color: colors.text,
      marginBottom: 18,
    },

    listContainer: {
      paddingBottom: 20,
      gap: 14,
    },

    card: {
      backgroundColor: colors.card,
      borderWidth: 1,
      borderRadius: 18,
      padding: 18,
    },

    noteTitle: {
      fontSize: 18,
      fontWeight: "700",
      color: colors.text,
      marginBottom: 8,
    },

    notePreview: {
      color: colors.subText,
      fontSize: 14,
      lineHeight: 22,
      marginBottom: 12,
    },

    noteDate: {
      color: colors.primary,
      fontWeight: "600",
      fontSize: 13,
    },

    imageHeader: {
      height: isTablet ? 240 : 180,
      justifyContent: "flex-end",
      marginBottom: 20,
    },

    imageStyle: {
      borderRadius: 24,
    },

    overlay: {
      backgroundColor: "rgba(0,0,0,0.35)",
      padding: 20,
      borderRadius: 24,
    },

    editorHeading: {
      color: "#FFFFFF",
      fontSize: isTablet ? 30 : 24,
      fontWeight: "700",
    },

    editorContainer: {
      gap: 16,
    },

    titleInput: {
      backgroundColor: colors.input,
      borderWidth: 1,
      borderColor: colors.border,
      borderRadius: 16,
      paddingHorizontal: 16,
      paddingVertical: 14,
      fontSize: 17,
      color: colors.text,
    },

    contentInput: {
      backgroundColor: colors.input,
      borderWidth: 1,
      borderColor: colors.border,
      borderRadius: 16,
      paddingHorizontal: 16,
      paddingTop: 16,
      fontSize: 15,
      color: colors.text,
    },

    buttonRow: {
      flexDirection: "row",
      gap: 12,
      marginTop: 10,
    },

    backButton: {
      flex: 1,
      backgroundColor: colors.card,
      borderWidth: 1,
      borderColor: colors.border,
      borderRadius: 14,
      paddingVertical: 14,
      alignItems: "center",
    },

    saveButton: {
      flex: 1,
      backgroundColor: colors.primary,
      borderRadius: 14,
      paddingVertical: 14,
      alignItems: "center",
    },

    buttonText: {
      color: "#FFFFFF",
      fontWeight: "700",
      fontSize: 15,
    },

    backButtonText: {
      color: colors.text,
      fontWeight: "700",
      fontSize: 15,
    },
  });