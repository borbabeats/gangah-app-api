import { BaseEntity } from './base.entity';
import { RegistrationStatus } from '../value-objects/registration-status.enum';

export class Registration extends BaseEntity {
  private _userId: string;
  private _eventId: string;
  private _status: RegistrationStatus;
  private _notes?: string;
  private _requestedAt: Date;
  private _confirmedAt?: Date;

  constructor(
    id: string,
    userId: string,
    eventId: string,
    status: RegistrationStatus = RegistrationStatus.PENDING,
    notes?: string,
    requestedAt?: Date,
    confirmedAt?: Date,
    createdAt?: Date,
    updatedAt?: Date,
  ) {
    super(id, createdAt, updatedAt);
    this._userId = userId;
    this._eventId = eventId;
    this._status = status;
    this._notes = notes;
    this._requestedAt = requestedAt || new Date();
    this._confirmedAt = confirmedAt;
  }

  get userId(): string {
    return this._userId;
  }

  get eventId(): string {
    return this._eventId;
  }

  get status(): RegistrationStatus {
    return this._status;
  }

  get notes(): string | undefined {
    return this._notes;
  }

  get requestedAt(): Date {
    return this._requestedAt;
  }

  get confirmedAt(): Date | undefined {
    return this._confirmedAt;
  }

  confirm(): void {
    if (this._status !== RegistrationStatus.PENDING) {
      throw new Error('Only pending registrations can be confirmed');
    }
    this._status = RegistrationStatus.CONFIRMED;
    this._confirmedAt = new Date();
    this.updatedAt = new Date();
  }

  reject(): void {
    if (this._status !== RegistrationStatus.PENDING) {
      throw new Error('Only pending registrations can be rejected');
    }
    this._status = RegistrationStatus.REJECTED;
    this.updatedAt = new Date();
  }

  cancel(): void {
    if (this._status === RegistrationStatus.CANCELLED) {
      throw new Error('Registration is already cancelled');
    }
    if (this._status === RegistrationStatus.REJECTED) {
      throw new Error('Cannot cancel a rejected registration');
    }
    this._status = RegistrationStatus.CANCELLED;
    this.updatedAt = new Date();
  }

  isConfirmed(): boolean {
    return this._status === RegistrationStatus.CONFIRMED;
  }

  isPending(): boolean {
    return this._status === RegistrationStatus.PENDING;
  }

  canCheckIn(): boolean {
    return this._status === RegistrationStatus.CONFIRMED;
  }
}
