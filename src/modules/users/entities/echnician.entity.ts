import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
  OneToOne,
  ManyToOne,
  JoinColumn,
  Index,
} from 'typeorm';
import { User } from './user.entity';
import { AvailabilityStatus } from 'src/common/enums/availability.enum';


@Entity('technicians')
@Index(['availability_status'])   // index
@Index(['is_verified'])           // index
@Index(['current_latitude', 'current_longitude'])  // spatial index
export class Technician {

  @PrimaryGeneratedColumn('uuid')  // UUID
  id: string;

  // ─── One-to-One with Users ───────────────────
  @OneToOne(() => User, (user) => user.technician, {
    onDelete: 'CASCADE',  // delete technician when user deleted
  })
  @JoinColumn({ name: 'user_id' })  // FK column
  user: User;

  @Column({ type: 'uuid' })
  user_id: string;  // FK → USERS

  // ─── Availability ─────────────────────────────
  @Column({
    type: 'enum',
    enum: AvailabilityStatus,
    default: AvailabilityStatus.UNAVAILABLE,  // DEFAULT unavailable
  })
  availability_status: AvailabilityStatus;

  // ─── Location ────────────────────────────────
  @Column({
    type: 'decimal',
    precision: 10,
    scale: 7,
    nullable: true,  // NULLABLE
  })
  current_latitude: number;

  @Column({
    type: 'decimal',
    precision: 10,
    scale: 7,
    nullable: true,  // NULLABLE
  })
  current_longitude: number;

  @Column({
    type: 'varchar',
    length: 300,
    nullable: true,  // NULLABLE
  })
  current_address: string;

  // ─── Stats ───────────────────────────────────
  @Column({
    type: 'decimal',
    precision: 3,
    scale: 2,
    default: 0,  // DEFAULT 0
  })
  average_rating: number;

  @Column({
    type: 'int',
    default: 0,  // DEFAULT 0
  })
  total_completed_jobs: number;

  @Column({
    type: 'int',
    default: 0,  // DEFAULT 0
  })
  total_rejected_jobs: number;

  // ─── Verification ────────────────────────────
  @Column({
    type: 'boolean',
    default: false,  // DEFAULT false
  })
  is_verified: boolean;

  @Column({
    type: 'timestamp',
    nullable: true,  // NULLABLE
  })
  verified_at: Date;

  @Column({
    type: 'uuid',
    nullable: true,  // NULLABLE
  })
  verified_by_admin_id: string;  // FK → ADMINS

  // ─── Job Config ──────────────────────────────
  @Column({
    type: 'int',
    default: 2,  // DEFAULT 2
  })
  max_concurrent_jobs: number;

  // ─── Timestamps ──────────────────────────────
  @CreateDateColumn({ nullable: false })
  created_at: Date;

  @UpdateDateColumn({ nullable: false })
  updated_at: Date;
}