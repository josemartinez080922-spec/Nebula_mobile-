import PushNotification from 'react-native-push-notification';
import {Platform} from 'react-native';

export class NotificationService {
  static async initialize(): Promise<void> {
    return new Promise((resolve) => {
      PushNotification.configure({
        onRegister: function (token) {
          console.log('TOKEN:', token);
        },

        onNotification: function (notification) {
          console.log('NOTIFICATION:', notification);
        },

        onAction: function (notification) {
          console.log('ACTION:', notification.action);
          console.log('NOTIFICATION:', notification);
        },

        onRegistrationError: function (err) {
          console.error(err.message, err);
        },

        permissions: {
          alert: true,
          badge: true,
          sound: true,
        },

        popInitialNotification: true,
        requestPermissions: Platform.OS === 'ios',
      });

      // Criar canal de notificação para Android
      PushNotification.createChannel(
        {
          channelId: 'nebula-tasks',
          channelName: 'Nebula Tasks',
          channelDescription: 'Notificações de tarefas do Nebula AI',
          playSound: true,
          soundName: 'default',
          importance: 4,
          vibrate: true,
        },
        (created) => console.log(`Canal criado: ${created}`)
      );

      resolve();
    });
  }

  static showTaskCompleted(taskTitle: string, result: string): void {
    PushNotification.localNotification({
      channelId: 'nebula-tasks',
      title: '✅ Tarefa Concluída',
      message: `${taskTitle} foi finalizada com sucesso!`,
      bigText: result,
      playSound: true,
      soundName: 'default',
      vibrate: true,
      priority: 'high',
      importance: 'high',
    });
  }

  static showTaskFailed(taskTitle: string, error: string): void {
    PushNotification.localNotification({
      channelId: 'nebula-tasks',
      title: '❌ Tarefa Falhou',
      message: `${taskTitle} não pôde ser concluída.`,
      bigText: error,
      playSound: true,
      soundName: 'default',
      vibrate: true,
      priority: 'high',
      importance: 'high',
    });
  }

  static showCreditsLow(credits: number): void {
    PushNotification.localNotification({
      channelId: 'nebula-tasks',
      title: '⚠️ Créditos Baixos',
      message: `Você tem apenas ${credits} créditos restantes.`,
      bigText: 'Considere fazer upgrade do seu plano para continuar usando o Nebula AI.',
      playSound: true,
      soundName: 'default',
      vibrate: true,
      priority: 'high',
      importance: 'high',
    });
  }

  static cancelAllNotifications(): void {
    PushNotification.cancelAllLocalNotifications();
  }
}