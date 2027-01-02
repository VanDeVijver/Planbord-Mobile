import { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  SectionList,
  Pressable,
  StyleSheet,
} from 'react-native';
import { useTranslation } from 'react-i18next';

// TODO Phase 5: from GET /rapporten
const EXAMPLE = [
  {
    id: 1,
    date: '2026-12-18',
    employee: 'Jan Peeters',
    status: 'Ingediend',
    minutes: 510,
  },
  {
    id: 2,
    date: '2026-12-18',
    employee: 'Sofie Janssens',
    status: 'Ingediend',
    minutes: 456,
  },
  {
    id: 3,
    date: '2026-12-17',
    employee: 'Jan Peeters',
    status: 'Gesloten',
    minutes: 456,
  },
];

const ReportsScreen = ({ navigation }) => {
  const { t } = useTranslation();
  const [search, setSearch] = useState('');

  const searchTerm = search.trim().toLowerCase();
  const filteredReports = EXAMPLE.filter(report =>
    report.employee.toLowerCase().includes(searchTerm),
  );

  const reportsByDate = filteredReports.reduce((groups, report) => {
    const group = groups[report.date] ?? [];
    return { ...groups, [report.date]: [...group, report] };
  }, {});

  const sections = Object.entries(reportsByDate).map(([date, reports]) => ({
    title: date,
    data: reports,
  }));

  const renderReport = ({ item }) => (
    <Pressable
      accessibilityRole="button"
      onPress={() => navigation.navigate('ReportCheck', { reportId: item.id })}
    >
      <Text>{item.employee}</Text>
      <Text>{item.status}</Text>
      <Text>
        {t('common.hoursMinutes', {
          hours: Math.floor(item.minutes / 60),
          minutes: item.minutes % 60,
        })}
      </Text>
    </Pressable>
  );

  return (
    <View style={styles.screen}>
      <TextInput
        value={search}
        onChangeText={setSearch}
        placeholder={t('common.search')}
        accessibilityLabel={t('common.search')}
        autoCorrect={false}
      />
      <SectionList
        sections={sections}
        renderItem={renderReport}
        renderSectionHeader={({ section }) => <Text>{section.title}</Text>}
        keyExtractor={item => String(item.id)}
        ListEmptyComponent={<Text>{t('reports.empty')}</Text>}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  screen: { flex: 1 },
});

export default ReportsScreen;
