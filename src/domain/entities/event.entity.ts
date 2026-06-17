import { BaseEntity } from './base.entity';
import { Location } from '../value-objects/location.vo';
import { Money } from '../value-objects/money.vo';

export class Event extends BaseEntity {
  private _title: string;
  private _moduleNumber: number;
  private _description?: string;
  private _coverImageUrl?: string;
  private _location: Location;
  private _startsAt: Date;
  private _endsAt: Date;
  private _capacity?: number;
  private _price: Money;
  private _qrSecret: string;
  private _checkinRadiusMeters: number;

  constructor(
    id: string,
    title: string,
    moduleNumber: number,
    location: Location,
    startsAt: Date,
    endsAt: Date,
    price: Money,
    qrSecret: string,
    description?: string,
    coverImageUrl?: string,
    capacity?: number,
    checkinRadiusMeters: number = 200,
    createdAt?: Date,
    updatedAt?: Date,
    deletedAt?: Date | null,
  ) {
    super(id, createdAt, updatedAt, deletedAt);
    this._title = title;
    this._moduleNumber = moduleNumber;
    this._location = location;
    this._startsAt = startsAt;
    this._endsAt = endsAt;
    this._price = price;
    this._qrSecret = qrSecret;
    this._description = description;
    this._coverImageUrl = coverImageUrl;
    this._capacity = capacity;
    this._checkinRadiusMeters = checkinRadiusMeters;
    this.validate();
  }

  private validate(): void {
    if (!this._title || this._title.trim().length === 0) {
      throw new Error('Title is required');
    }
    if (this._moduleNumber < 1 || this._moduleNumber > 4) {
      throw new Error('Module number must be between 1 and 4');
    }
    if (this._startsAt >= this._endsAt) {
      throw new Error('Start time must be before end time');
    }
    if (this._capacity !== undefined && this._capacity <= 0) {
      throw new Error('Capacity must be positive');
    }
    if (this._checkinRadiusMeters <= 0) {
      throw new Error('Check-in radius must be positive');
    }
  }

  get title(): string {
    return this._title;
  }

  get moduleNumber(): number {
    return this._moduleNumber;
  }

  get description(): string | undefined {
    return this._description;
  }

  get coverImageUrl(): string | undefined {
    return this._coverImageUrl;
  }

  get location(): Location {
    return this._location;
  }

  get startsAt(): Date {
    return this._startsAt;
  }

  get endsAt(): Date {
    return this._endsAt;
  }

  get capacity(): number | undefined {
    return this._capacity;
  }

  get price(): Money {
    return this._price;
  }

  get qrSecret(): string {
    return this._qrSecret;
  }

  get checkinRadiusMeters(): number {
    return this._checkinRadiusMeters;
  }

  isPast(): boolean {
    return this._endsAt < new Date();
  }

  isOngoing(): boolean {
    const now = new Date();
    return this._startsAt <= now && this._endsAt >= now;
  }

  isFuture(): boolean {
    return this._startsAt > new Date();
  }

  updateDetails(data: {
    title?: string;
    description?: string;
    coverImageUrl?: string;
    capacity?: number;
    price?: Money;
    checkinRadiusMeters?: number;
  }): void {
    if (data.title !== undefined) {
      this._title = data.title;
    }
    if (data.description !== undefined) {
      this._description = data.description;
    }
    if (data.coverImageUrl !== undefined) {
      this._coverImageUrl = data.coverImageUrl;
    }
    if (data.capacity !== undefined) {
      this._capacity = data.capacity;
    }
    if (data.price !== undefined) {
      this._price = data.price;
    }
    if (data.checkinRadiusMeters !== undefined) {
      this._checkinRadiusMeters = data.checkinRadiusMeters;
    }
    this.updatedAt = new Date();
  }
}
