import {
  View,
  Text,
  Button,
  Pressable,
  ScrollView,
  StyleSheet,
} from 'react-native';
import { useTranslation } from 'react-i18next';

// TODO Phase 5: from GET /rapporten/{id}/controle
const EXAMPLE = {
  employee: 'Jan Peeters',
  date: '2026-12-18',
  score: 62,
  tolerance: 15,
  sites: [
    {
      projectId: 1,
      name: 'Ziekenhuis Campus Noord',
      reported: 315,
      measured: 320,
      from: '07:04',
      to: '12:24',
    },
    {
      projectId: 2,
      name: 'Werkplaats',
      reported: 195,
      measured: 163,
      from: '13:15',
      to: '15:58',
    },
  ],
};

const ReportCheckScreen = ({ route, navigation }) => {
  const { t } = useTranslation();
  const { reportId } = route.params;

  const isWithinTolerance = site =>
    Math.abs(site.reported - site.measured) <= EXAMPLE.tolerance;

  const formatMinutes = minutes =>
    t('common.hoursMinutes', {
      hours: Math.floor(minutes / 60),
      minutes: String(minutes % 60).padStart(2, '0'),
    });

  const renderSite = site => {
    const difference = site.reported - site.measured;

    return (
      <View key={site.projectId}>
        <Pressable
          accessibilityRole="link"
          onPress={() =>
            navigation.navigate('Site', { projectId: site.projectId })
          }
        >
          <Text>{site.name}</Text>
        </Pressable>

        <View style={styles.row}>
          <View style={styles.block}>
            <Text>{t('check.reported')}</Text>
            <Text>{formatMinutes(site.reported)}</Text>
          </View>
          <View style={styles.block}>
            <Text>{t('check.measured')}</Text>
            <Text>
              {site.from} – {site.to}
            </Text>
            <Text>{formatMinutes(site.measured)}</Text>
          </View>
        </View>

        <Text>
          {t('check.difference')}: {difference > 0 ? '+' : ''}
          {difference} min
        </Text>
        <Text>
          {isWithinTolerance(site)
            ? t('check.withinTolerance')
            : t('check.outsideTolerance')}
        </Text>
      </View>
    );
  };

  return (
    <ScrollView>
      <Text>
        {EXAMPLE.employee} – {EXAMPLE.date}
      </Text>
      <Text>reportId: {reportId}</Text>

      <Text>
        {t('check.scoreExplain', {
          percent: EXAMPLE.score,
          tolerance: EXAMPLE.tolerance,
        })}
      </Text>

      {EXAMPLE.sites.map(renderSite)}

      <Button
        title={t('check.approve')}
        onPress={() => {
          /* TODO Phase 5: POST .../sluiten */
        }}
      />
      <Button
        title={t('check.release')}
        onPress={() => {
          /* TODO Phase 6: ask for a reason, then POST .../vrijgeven */
        }}
      />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  row: { flexDirection: 'row' },
  block: { flex: 1 },
});

export default ReportCheckScreen;
