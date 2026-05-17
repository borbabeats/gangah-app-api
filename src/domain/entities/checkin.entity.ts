import { BaseEntity } from './base.entity';

export class Checkin extends BaseEntity {
  private _userId: string;
  private _eventId: string;
  private _checkedInAt: Date;
  private _latitude?: number;
  private _longitude?: number;
  private _method: string;

  constructor(
    id: string,
    userId: string,
    eventId: string,
    checkedInAt?: Date,
    latitude?: number,
    longitude?: number,
    method: string = 'qr',
    createdAt?: Date,
    updatedAt?: Date,
  ) {
    super(id, createdAt, updatedAt);
    this._userId = userId;
    this._eventId = eventId;
    this._checkedInAt = checkedInAt || new Date();
    this._latitude = latitude;
    this._longitude = longitude;
    this._method = method;
  }

  get userId(): string {
    return this._userId;
  }

  get eventId(): string {
    return this._eventId;
  }

  get checkedInAt(): Date {
    return this._checkedInAt;
  }

  get latitude(): number | undefined {
    return this._latitude;
  }

  get longitude(): number | undefined {
    return this._longitude;
  }

  get method(): string {
    return this._method;
  }

  hasLocation(): boolean {
    return this._latitude !== undefined && this._longitude !== undefined;
  }
}
