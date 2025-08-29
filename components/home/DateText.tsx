import React from 'react';
import { ThemedText } from '../ThemedText';
import { styles } from '@/styles/home.styles';

interface DateTextProps {
  suffix?: string; 
}

const DateText: React.FC<DateTextProps> = ({ suffix }) => {
  const today = new Date();
  const day = today.getDate();
  const month = today.toLocaleString('default', { month: 'long' });

  const getDaySuffix = (day: number) => {
    if (day > 3 && day < 21) return 'th'; 
    switch (day % 10) {
      case 1: return 'st';
      case 2: return 'nd';
      case 3: return 'rd';
      default: return 'th';
    }
  };
  const daySuffix = getDaySuffix(day);
  const textStyle = suffix ? styles.dateTextWithSuffix : styles.dateTextWithoutSuffix;

  return (
    <ThemedText style={textStyle}>
      {day}
      {daySuffix} {month} {suffix}
    </ThemedText>
  );
};

export default DateText;
