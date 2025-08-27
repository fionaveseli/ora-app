import Header from "@/components/Header"; // adjust path if needed
import moment from "moment";
import React, { useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import CalendarStrip from "react-native-calendar-strip";

export default function CalendarScreen() {
  // Helper to get 7-day range around today
  const today = new Date();
  const [selectedDate, setSelectedDate] = useState(today);

  // Generate 7 days: 3 before, today, 3 after

  // Dummy times for summary card
  const dummyTimes = {
    clockIn: "17:10:00",
    clockOut: "17:50:00",
    hours: "7.50",
  };

  // Date formatting helpers
  const formatDate = (date: Date) =>
    date.toLocaleDateString(undefined, {
      year: "numeric",
      month: "long",
      day: "numeric",
    });

  return (
    <View style={styles.container}>
      <Header name="Max Musterman" role="Employee" />
      {/* Calendar Summary Screen */}
      <View style={{ marginTop: 8 }}>
        <Text style={styles.reportTitle}>Daily Report</Text>
        <Text style={styles.reportDate}>{formatDate(selectedDate)}</Text>
        {/* Calendar Strip */}
        {/* <FlatList
          data={days}
          keyExtractor={(item) => item.toISOString()}
          horizontal
          showsHorizontalScrollIndicator={false}
          style={{ marginVertical: 18 }}
          contentContainerStyle={{ gap: 18 }}
          renderItem={({ item }) => {
            const selected = isSameDay(item, selectedDate);
            return (
              <TouchableOpacity onPress={() => setSelectedDate(item)}>
                <View style={{ alignItems: "center" }}>
                  <Text
                    style={[styles.calWeek, selected && styles.calWeekSelected]}
                  >
                    {getWeekday(item)}
                  </Text>
                  <Text
                    style={[styles.calDay, selected && styles.calDaySelected]}
                  >
                    {getDayNum(item)}
                  </Text>
                  {selected && <View style={styles.calDot} />}
                </View>
              </TouchableOpacity>
            );
          }}
        /> */}
        <CalendarStrip
          scrollable
          calendarColor="#0D0D0D"
          highlightDateNameStyle={{ color: "#E7FF39", fontWeight: "700" }}
          highlightDateNumberStyle={{ color: "#E7FF39", fontWeight: "700" }}
          dateNameStyle={{ color: "#888", fontSize: 14 }}
          dateNumberStyle={{ color: "#888", fontSize: 18 }}
          selectedDate={moment(selectedDate)}
          onDateSelected={(date) => setSelectedDate(date.toDate())}
          iconContainer={{ flex: 0.1 }}
          style={{ height: 100, paddingBottom: 8 }}
          markedDates={[
            {
              date: moment(selectedDate),
              dots: [{ color: "#E7FF39", selectedDotColor: "#E7FF39" }],
            },
          ]}
        />
        {/* Summary Card */}
        <View style={styles.summaryCard}>
          {/* Left */}
          <View style={styles.summaryLeft}>
            <Text style={styles.summaryHours}>H: {dummyTimes.hours}</Text>
            <Text style={styles.summaryDate}>{formatDate(selectedDate)}</Text>
          </View>
          {/* Divider */}
          <View style={styles.summaryDivider} />
          {/* Right */}
          <View style={styles.summaryRight}>
            <View style={{ marginBottom: 8 }}>
              <Text style={styles.summaryLabel}>Clock In Work</Text>
              <Text style={styles.summaryTime}>{dummyTimes.clockIn}</Text>
            </View>
            <View>
              <Text style={styles.summaryLabel}>Clock Out Work</Text>
              <Text style={styles.summaryTime}>{dummyTimes.clockOut}</Text>
            </View>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0D0D0D",
    paddingHorizontal: 24,
    paddingTop: 60,
  },
  reportTitle: {
    textAlign: "center",
    color: "#888",
    fontSize: 16,
    fontWeight: "500",
    marginBottom: 2,
  },
  reportDate: {
    textAlign: "center",
    color: "#fff",
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 8,
  },
  calWeek: {
    color: "#888",
    fontSize: 14,
    fontWeight: "500",
  },
  calWeekSelected: {
    color: "#E7FF39",
    fontWeight: "700",
  },
  calDay: {
    color: "#888",
    fontSize: 18,
    fontWeight: "500",
    marginTop: 2,
  },
  calDaySelected: {
    color: "#E7FF39",
    fontWeight: "700",
  },
  calDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: "#E7FF39",
    marginTop: 3,
  },
  summaryCard: {
    backgroundColor: "#2B2B2B",
    borderRadius: 20,
    padding: 20,
    flexDirection: "row",
    alignItems: "center",
    marginTop: 8,
  },
  summaryLeft: {
    flex: 1,
    justifyContent: "center",
  },
  summaryHours: {
    color: "#E7FF39",
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 2,
  },
  summaryDate: {
    color: "#aaa",
    fontSize: 13,
    fontWeight: "400",
  },
  summaryDivider: {
    width: 1,
    height: 54,
    backgroundColor: "#444",
    marginHorizontal: 18,
    borderRadius: 1,
  },
  summaryRight: {
    flex: 1,
    justifyContent: "center",
  },
  summaryLabel: {
    color: "#888",
    fontSize: 14,
    fontWeight: "500",
  },
  summaryTime: {
    color: "#E7FF39",
    fontSize: 16,
    fontWeight: "700",
    marginTop: 1,
  },
});
