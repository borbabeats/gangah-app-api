export class CreateProfileDto {
  id: string;
  fullName?: string;
  avatarUrl?: string;
  phone?: string;
  roles: string[];
}
