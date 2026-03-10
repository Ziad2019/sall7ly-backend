import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  OneToOne,
  JoinColumn,
} from 'typeorm';
import { User } from './user.entity';

@Entity('clients')
export class Client {

  @PrimaryGeneratedColumn('uuid')  //  UUID
  id: string;

  // ─── One-to-One with Users ───────────────────
  @OneToOne(() => User, (user) => user.client, {
    onDelete: 'CASCADE',  //  delete client when user deleted
  })
  @JoinColumn({ name: 'user_id' })  //  FK column name
  user: User;

  @Column({ type: 'uuid' })
  user_id: string;  // FK → USERS

  // ─── Location ────────────────────────────────
  @Column({
    type: 'decimal',
    precision: 10,
    scale: 7,
    nullable: true,  //  NULLABLE
  })
  defaultLatitude: number;

  @Column({
    type: 'decimal',
    precision: 10,
    scale: 7,
    nullable: true,  //  NULLABLE
  })
  defaultLongitude: number;

  @Column({
    type: 'varchar',
    length: 300,
    nullable: true,  //  NULLABLE
  })
  defaultAddress: string;

  // ─── Stats ───────────────────────────────────
  @Column({
    type: 'decimal',
    precision: 3,
    scale: 2,
    default: 0,  //  DEFAULT 0
  })
  average_rating_given: number;

  @Column({
    type: 'int',
    default: 0,  //  DEFAULT 0
  })
  totalRequests: number;

  @CreateDateColumn({
    nullable: false,
  })
  created_at: Date;
    @CreateDateColumn({
    nullable: false,
    })
  updated_at: Date;
}