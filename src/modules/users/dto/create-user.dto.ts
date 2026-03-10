import {
  IsString,
  IsNotEmpty,
  IsEnum,
  IsOptional,
  Matches,
  MaxLength,
  MinLength,
} from 'class-validator';
import { UserLanguage } from 'src/common/enums/user-language.enum';
import { UserRole } from 'src/common/enums/user-role.enum';


export class CreateUserDto {

  // ─── Phone Number ─────────────────────────
  @IsString()
  @IsNotEmpty()
  @Matches(/^\+[1-9]\d{1,14}$/, {
    message: 'phone_number must be in international format (+201...)',
  })
  @MaxLength(20)
  phone_number: string;

  // ─── Full Name ────────────────────────────
  @IsString()
  @IsNotEmpty()
  @MinLength(3, { message: 'full_name must be at least 3 characters' })
  @MaxLength(100)
  full_name: string;

  // ─── Profile Picture ──────────────────────
  @IsString()
  @IsOptional()   // 👈 NULLABLE
  @MaxLength(500)
  profile_picture_url?: string;

  // ─── Role ─────────────────────────────────
  @IsEnum(UserRole, {
    message: 'role must be one of: client, technician, admin',
  })
  @IsNotEmpty()
  role: UserRole;

  // ─── Device Token ─────────────────────────
  @IsString()
  @IsOptional()   // 👈 NULLABLE
  @MaxLength(500)
  device_token?: string;

  // ─── Preferred Language ───────────────────
  @IsEnum(UserLanguage, {
    message: 'preferred_language must be ar or en',
  })
  @IsOptional()
  preferred_language?: UserLanguage;
}