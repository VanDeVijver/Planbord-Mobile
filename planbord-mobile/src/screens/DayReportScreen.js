import { useState } from 'react';
import { View, Text, TextInput, Button, ScrollView } from 'react-native';
import { useTranslation } from 'react-i18next';

// TODO Phase 5: from GET /mijndag/rapport
const EXAMPLE_DATE = '2026-12-18';
const EXAMPLE_LINES = [
  {
    projectId: 1,
    site: 'Ziekenhuis Campus Noord',
    status: 'GEWERKT',
    minutes: '315',
    description: '',
  },
  {
    projectId: 2,
    site: 'Werkplaats',
    status: 'GEWERKT',
    minutes: '195',
    description: '',
  },
];

const STATUSES = ['GEWERKT', 'NIET_GEWEEST', 'GEANNULEERD'];

const DayReportScreen = () => {
  const { t } = useTranslation();
  const [start, setStart] = useState('07:00');
  const [end, setEnd] = useState('16:00');
  const [pause, setPause] = useState('30');
  const [lines, setLines] = useState(EXAMPLE_LINES);

  const updateLine = (index, field, value) => {
    setLines(
      lines.map((line, i) =>
        i === index ? { ...line, [field]: value } : line,
      ),
    );
  };

  const descriptionLabel = line =>
    line.status === 'GEWERKT' ? t('report.workDone') : t('report.reason');

  const total = lines.reduce(
    (sum, line) => sum + (Number(line.minutes) || 0),
    0,
  );

  return (
    <ScrollView>
      <Text>{EXAMPLE_DATE}</Text>

      <TextInput
        value={start}
        onChangeText={setStart}
        placeholder={t('report.start')}
        accessibilityLabel={t('report.start')}
      />
      <TextInput
        value={end}
        onChangeText={setEnd}
        placeholder={t('report.end')}
        accessibilityLabel={t('report.end')}
      />
      <TextInput
        value={pause}
        onChangeText={setPause}
        placeholder={t('report.pause')}
        accessibilityLabel={t('report.pause')}
        keyboardType="number-pad"
      />

      {lines.map((line, index) => (
        <View key={line.projectId}>
          <Text>{line.site}</Text>
          {STATUSES.map(status => (
            <Button
              key={status}
              title={t(`report.lineStatus.${status}`)}
              disabled={line.status === status}
              onPress={() => updateLine(index, 'status', status)}
            />
          ))}
          <TextInput
            value={line.minutes}
            onChangeText={value => updateLine(index, 'minutes', value)}
            placeholder={t('report.minutesOnSite')}
            accessibilityLabel={t('report.minutesOnSite')}
            keyboardType="number-pad"
          />
          <TextInput
            value={line.description}
            onChangeText={value => updateLine(index, 'description', value)}
            placeholder={descriptionLabel(line)}
            accessibilityLabel={descriptionLabel(line)}
          />
        </View>
      ))}

      <Text>
        {t('report.total')}:{' '}
        {t('common.hoursMinutes', {
          hours: Math.floor(total / 60),
          minutes: String(total % 60).padStart(2, '0'),
        })}
      </Text>

      <Button
        title={t('report.saveDraft')}
        onPress={() => {
          /* TODO Phase 5: PUT as concept */
        }}
      />
      <Button
        title={t('report.submit')}
        onPress={() => {
          /* TODO Phase 5: validate, then submit */
        }}
      />
    </ScrollView>
  );
};

export default DayReportScreen;
