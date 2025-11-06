import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

import { Pressable } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

export default function AbsenceStudentCard({
  date = "2025-05-23",
  subject = "Mathématiques",
  time = "08:00 - 12:00",
  status = "approved", // or "pending"
  comment = "",
}) {
  let statusColor, statusBg, statusLabel, accentColor;
  if (status === "approved") {
    statusColor = "#2ecc71";
    statusBg = "#eafaf1";
    statusLabel = "Justifiée";
    accentColor = "#2ecc71";
  } else if (status === "pending") {
    statusColor = "#ff9800";
    statusBg = "#fff5e6";
    statusLabel = "En attente";
    accentColor = "#ff9800";
  } else if (status === "unjustified") {
    statusColor = "#e74c3c";
    statusBg = "#ffeaea";
    statusLabel = "Non justifiée";
    accentColor = "#e74c3c";
  } else {
    statusColor = "#bcbcbc";
    statusBg = "#f0f0f0";
    statusLabel = status;
    accentColor = "#bcbcbc";
  }

  const [pressed, setPressed] = React.useState(false);
  return (
    <Pressable
      style={({ pressed }) => [styles.cardWrapper, pressed && { opacity: 0.93, transform: [{ scale: 0.98 }] }]}
      onPressIn={() => setPressed(true)}
      onPressOut={() => setPressed(false)}
    >
      <View style={[styles.accentBar, { backgroundColor: accentColor }]} />
      <LinearGradient
        colors={["#fafdff", "#e3eefe"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.cardContent}
      >
        <View style={styles.topRow}>
          <Text style={styles.subject}>{subject}</Text>
          <Text style={styles.time}>{time}</Text>
        </View>
        <View style={styles.midRow}>
          <Text style={styles.datePill}>{date}</Text>
          <View style={[styles.statusBadge, { backgroundColor: statusBg, borderColor: statusColor }]}> 
            <Text style={[styles.statusText, { color: statusColor }]}>{statusLabel}</Text>
          </View>
        </View>
        {comment ? <Text style={styles.comment}>{comment}</Text> : null}
      </LinearGradient>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  cardWrapper: {
    flexDirection: 'row',
    alignItems: 'stretch',
    backgroundColor: 'transparent',
    marginVertical: 6,
    borderRadius: 22,
    shadowColor: '#b8c6db',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.14,
    shadowRadius: 18,
    elevation: 7,
  },
  accentBar: {
    width: 7,
    borderTopLeftRadius: 22,
    borderBottomLeftRadius: 22,
    marginRight: -2,
  },
  cardContent: {
    flex: 1,
    backgroundColor: 'rgba(245,248,255,0.98)',
    borderTopRightRadius: 22,
    borderBottomRightRadius: 22,
    borderTopLeftRadius: 16,
    borderBottomLeftRadius: 16,
    paddingVertical: 18,
    paddingHorizontal: 22,
    minHeight: 90,
    justifyContent: 'center',
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    marginBottom: 2,
  },
  subject: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#222f3e',
    fontFamily: '-apple-system, Roboto, Helvetica Neue, sans-serif',
    flex: 1,
  },
  time: {
    fontSize: 15,
    color: '#5c6e8c',
    fontWeight: '600',
    marginLeft: 10,
    backgroundColor: '#f0f4fa',
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 2,
    overflow: 'hidden',
  },
  midRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
    marginTop: 4,
  },
  datePill: {
    backgroundColor: '#e3e8ef',
    color: '#3a4a5a',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 3,
    fontSize: 13,
    fontWeight: '600',
    marginRight: 10,
    fontFamily: '-apple-system, Roboto, Helvetica Neue, sans-serif',
  },
  statusBadge: {
    marginLeft: 'auto',
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 16,
    borderWidth: 1.5,
    minWidth: 76,
    alignItems: 'center',
    borderColor: '#2ecc71', // default, overridden inline
    backgroundColor: '#eafaf1', // default, overridden inline
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.12,
    shadowRadius: 7,
    elevation: 2,
  },
  statusText: {
    fontWeight: 'bold',
    fontSize: 13,
    letterSpacing: 0.3,
    textTransform: 'uppercase',
    fontFamily: '-apple-system, Roboto, Helvetica Neue, sans-serif',
  },
  reason: {
    fontSize: 14,
    color: '#4a5a6a',
    marginTop: 2,
    marginBottom: 0,
    fontWeight: '500',
    fontFamily: '-apple-system, Roboto, Helvetica Neue, sans-serif',
  },
  comment: {
    fontSize: 13,
    color: '#888',
    marginTop: 2,
    fontStyle: 'italic',
    fontFamily: '-apple-system, Roboto, Helvetica Neue, sans-serif',
  },
});
