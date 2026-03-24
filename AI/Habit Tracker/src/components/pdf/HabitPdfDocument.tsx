import { Document, Page, Text, View, StyleSheet } from "@react-pdf/renderer"
import { format, getDaysInMonth } from "date-fns"

interface HabitPdfDocumentProps {
  month: Date
  habits: string[]
}

const styles = StyleSheet.create({
  page: {
    padding: 24,
    fontSize: 10,
    fontFamily: "Helvetica",
    flexDirection: "column",
    gap: 12,
  },
  header: {
    borderBottom: "1px solid #111827",
    paddingBottom: 6,
    alignItems: "center",
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    textTransform: "uppercase",
    letterSpacing: 1,
  },
  subtitle: {
    fontSize: 10,
    color: "#6b7280",
    marginTop: 2,
    textTransform: "uppercase",
  },
  grid: {
    border: "1px solid #111827",
  },
  gridRow: {
    flexDirection: "row",
    borderBottom: "1px solid #111827",
  },
  gridHeaderCell: {
    paddingVertical: 4,
    paddingHorizontal: 4,
    borderRight: "1px solid #111827",
    backgroundColor: "#f3f4f6",
    textAlign: "center",
  },
  gridCell: {
    paddingVertical: 6,
    paddingHorizontal: 4,
    borderRight: "1px solid #111827",
  },
  habitCell: {
    width: 90,
    borderRight: "1px solid #111827",
    paddingVertical: 6,
    paddingHorizontal: 6,
    fontWeight: "bold",
  },
  dayCell: {
    width: 16,
    textAlign: "center",
  },
  sectionRow: {
    flexDirection: "row",
    gap: 12,
  },
  section: {
    border: "1px solid #111827",
    padding: 8,
    flex: 1,
    minHeight: 90,
  },
  sectionTitle: {
    fontSize: 10,
    fontWeight: "bold",
    marginBottom: 6,
    textTransform: "uppercase",
  },
  chartGrid: {
    borderTop: "1px solid #d1d5db",
    borderLeft: "1px solid #d1d5db",
    height: 60,
  },
})

export function HabitPdfDocument({ month, habits }: HabitPdfDocumentProps) {
  const daysInMonth = getDaysInMonth(month)
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1)

  const paddedHabits = [...habits]
  while (paddedHabits.length < 10) paddedHabits.push("")

  return (
    <Document>
      <Page size="A4" orientation="landscape" style={styles.page}>
        <View style={styles.header}>
          <Text style={styles.title}>{format(month, "MMMM yyyy")}</Text>
          <Text style={styles.subtitle}>Habit Tracker</Text>
        </View>

        <View style={styles.grid}>
          <View style={styles.gridRow}>
            <Text style={[styles.gridHeaderCell, styles.habitCell]}>Habit / Routine</Text>
            {days.map((day) => (
              <Text key={day} style={[styles.gridHeaderCell, styles.dayCell]}>
                {day}
              </Text>
            ))}
          </View>
          {paddedHabits.map((habit, index) => (
            <View key={`${habit}-${index}`} style={styles.gridRow}>
              <Text style={[styles.gridCell, styles.habitCell]}>{habit}</Text>
              {days.map((day) => (
                <Text key={`${index}-${day}`} style={[styles.gridCell, styles.dayCell]}></Text>
              ))}
            </View>
          ))}
        </View>

        <View style={styles.sectionRow}>
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Mood / Metric Chart</Text>
            <View style={styles.chartGrid} />
          </View>
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Screen Time</Text>
            <View style={styles.chartGrid} />
          </View>
        </View>

        <View style={styles.sectionRow}>
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Achievements</Text>
          </View>
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Notes / Reflections</Text>
          </View>
        </View>
      </Page>
    </Document>
  )
}
