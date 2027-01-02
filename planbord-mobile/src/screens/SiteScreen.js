import {
  View,
  Text,
  Button,
  FlatList,
  ScrollView,
  Linking,
} from 'react-native';
import { useTranslation } from 'react-i18next';

// TODO Phase 5: from GET /projecten/{id}
const VOORBEELD = {
  naam: 'Ziekenhuis Campus Noord',
  adres: 'Noordring 100, Antwerpen',
  projectleider: 'Jan Peeters',
  start: '2026-05-08',
  einde: '2027-06-11',
  taken: [{ id: 1, omschrijving: 'Kabels trekken', klaar: false }],
  dezeWeek: [{ id: 1, datum: '2026-12-18', medewerker: 'Jan Peeters' }],
};

const WerfScreen = ({ route }) => {
  const { t } = useTranslation();
  const { projectId } = route.params;

  const openInMaps = () => {
    // TODO (new): Linking.openURL('https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(adres))
    //       import Linking from 'react-native'. It opens the Maps app on Android and a tab on web.
    Linking.openURL(
      'https://www.google.com/maps/search/?api=1&query=' +
        encodeURIComponent(VOORBEELD.adres),
    );
  };

  return (
    <ScrollView>
      <Text>projectId: {projectId}</Text>

      <Text>{VOORBEELD.naam}</Text>
      <Text>{VOORBEELD.adres}</Text>
      <Button title={t('site.openMaps')} onPress={openInMaps} />
      <Text>
        {t('site.projectLeader')}: {VOORBEELD.projectleider}
      </Text>
      <Text>
        {t('site.period')}: {VOORBEELD.start} – {VOORBEELD.einde}
      </Text>
      <Text>{t('site.tasks')}:</Text>
      {VOORBEELD.taken.map(taak => (
        <Text key={taak.id}>
          {taak.klaar ? '✓' : '○'} {taak.omschrijving}
        </Text>
      ))}
      <Text>{t('site.thisWeek')}:</Text>
      {VOORBEELD.dezeWeek.map(planning => (
        <Text key={planning.id}>
          {planning.datum}: {planning.medewerker}
        </Text>
      ))}
    </ScrollView>
  );
};

export default WerfScreen;
