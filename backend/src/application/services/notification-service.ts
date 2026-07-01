import { NotificationRepository } from '../../infrastructure/repositories/notification-repository';
import { Notification } from '../../domain/entities/notification';

export class NotificationService {
  constructor(private notificationRepository: NotificationRepository) {}

  async getByUserId(userId: number): Promise<Notification[]> {
    return this.notificationRepository.findByUserId(userId);
  }

  async markAsRead(id: number, userId: number): Promise<Notification | null> {
    return this.notificationRepository.markAsRead(id);
  }

  async create(userId: number, type: string, message: string, relatedId?: number): Promise<Notification> {
    return this.notificationRepository.create(userId, type, message, relatedId);
  }
}
