import { BaseEntity } from './base.entity';

export class Profile extends BaseEntity {
  private _fullName?: string;
  private _avatarUrl?: string;
  private _phone?: string;
  private _diplomaEarnedAt?: Date;
  private _bio?: string;
  private _specialties?: string[];

  constructor(
    id: string,
    fullName?: string,
    avatarUrl?: string,
    phone?: string,
    diplomaEarnedAt?: Date,
    bio?: string,
    specialties?: string[],
    createdAt?: Date,
    updatedAt?: Date,
  ) {
    super(id, createdAt, updatedAt);
    this._fullName = fullName;
    this._avatarUrl = avatarUrl;
    this._phone = phone;
    this._diplomaEarnedAt = diplomaEarnedAt;
    this._bio = bio;
    this._specialties = specialties;
  }

  get fullName(): string | undefined {
    return this._fullName;
  }

  get avatarUrl(): string | undefined {
    return this._avatarUrl;
  }

  get phone(): string | undefined {
    return this._phone;
  }

  get diplomaEarnedAt(): Date | undefined {
    return this._diplomaEarnedAt;
  }

  get bio(): string | undefined {
    return this._bio;
  }

  get specialties(): string[] | undefined {
    return this._specialties;
  }

  updateProfile(data: {
    fullName?: string;
    avatarUrl?: string;
    phone?: string;
    bio?: string;
    specialties?: string[];
  }): void {
    if (data.fullName !== undefined) {
      this._fullName = data.fullName;
    }
    if (data.avatarUrl !== undefined) {
      this._avatarUrl = data.avatarUrl;
    }
    if (data.phone !== undefined) {
      this._phone = data.phone;
    }
    if (data.bio !== undefined) {
      this._bio = data.bio;
    }
    if (data.specialties !== undefined) {
      this._specialties = data.specialties;
    }
    this.updatedAt = new Date();
  }

  awardDiploma(): void {
    this._diplomaEarnedAt = new Date();
  }

  hasDiploma(): boolean {
    return this._diplomaEarnedAt !== undefined;
  }

  addSpecialty(specialty: string): void {
    if (!this._specialties) {
      this._specialties = [];
    }
    if (!this._specialties.includes(specialty)) {
      this._specialties.push(specialty);
    }
  }
}
