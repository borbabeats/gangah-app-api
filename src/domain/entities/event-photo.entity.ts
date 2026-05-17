import { BaseEntity } from './base.entity';

export class EventPhoto extends BaseEntity {
  private _eventId: string;
  private _photoUrl: string;
  private _caption?: string;

  constructor(
    id: string,
    eventId: string,
    photoUrl: string,
    caption?: string,
    createdAt?: Date,
    updatedAt?: Date,
  ) {
    super(id, createdAt, updatedAt);
    this._eventId = eventId;
    this._photoUrl = photoUrl;
    this._caption = caption;
    this.validate();
  }

  private validate(): void {
    if (!this._photoUrl || this._photoUrl.trim().length === 0) {
      throw new Error('Photo URL is required');
    }
  }

  get eventId(): string {
    return this._eventId;
  }

  get photoUrl(): string {
    return this._photoUrl;
  }

  get caption(): string | undefined {
    return this._caption;
  }

  updateCaption(caption: string): void {
    this._caption = caption;
    this.updatedAt = new Date();
  }
}
