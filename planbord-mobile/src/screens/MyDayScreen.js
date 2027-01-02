import { View, Text, FlatList, Button } from 'react-native';
import { useTranslation } from 'react-i18next';

// TODO Phase 5: from GET /mijndag
const EXAMPLE = {
  date: '2026-12-18',
  message: 'Vergeet de sleutel van de werkplaats niet.',
  reportStatus: 'Concept',
  sites: [
    {
      id: 1,
      name: 'Ziekenhuis Campus Noord',
      address: 'Noordring 100, Antwerpen',
      tasks: [{ id: 1, description: 'Kabels trekken', done: false }],
    },
  ],
};

const MyDayScreen = ({ navigation }) => {
  const { t } = useTranslation();

  const renderSite = ({ item }) => {
    return (
      <View>
        <Text>
          <Text>{t('site.name')}:</Text>
          {item.name}
        </Text>
        <Text>
          <Text>{t('site.address')}: </Text>
          {item.address}
        </Text>
        <Text>{t('myDay.tasks')}:</Text>
        {item.tasks.map(task => (
          <Text key={task.id}>
            {task.done ? '✓' : '○'} {task.description}
          </Text>
        ))}
      </View>
    );
  };
  return (
    <View>
      <Text>{t('myDay.title')}</Text>
      <Text>{EXAMPLE.date}</Text>

      {EXAMPLE.message && <Text>{EXAMPLE.message}</Text>}

      <FlatList
        data={EXAMPLE.sites}
        renderItem={renderSite}
        keyExtractor={item => String(item.id)}
      />
      <Text>
        {t('myDay.reportStatus')}: {EXAMPLE.reportStatus}
      </Text>
      <Button
        title={t('myDay.fillReport')}
        onPress={() => navigation.navigate('DayReport')}
      />
    </View>
  );
};

export default MyDayScreen;
