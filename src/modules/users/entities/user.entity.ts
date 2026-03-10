import { UserLanguage } from "src/common/enums/user-language.enum";
import { UserRole } from "src/common/enums/user-role.enum";
import { UserStatus } from "src/common/enums/user-staus.enum";
import { Column, Entity, Index, OneToOne, PrimaryGeneratedColumn } from "typeorm";
import { UUID } from "typeorm/driver/mongodb/bson.typings.js";
import { Client } from "./client.entites";
import { Technician } from "./echnician.entity";



@Entity("users")
@Index(['phoneNumber'])  
@Index(['role'])          
@Index(['status']) 
export class User {
  @PrimaryGeneratedColumn("uuid")
  id: number;
  @Column({length: 100})
 fullName: string;
    @Column({length: 20, unique: true})
    phoneNumber: string;
    @Column({length: 500, unique: true , nullable: true})
    profillePictureUrl: string
    @Column({
        type: "enum",
        enum: UserRole,
        default: UserRole.CLIENT,
        })
    role: UserRole;
@Column({
        type: "enum",
        enum: UserStatus,
        default: UserStatus.ACTIVE,
        })
    status: UserStatus;
    @Column({length: 500, unique: true, nullable: true})
    deviceToken: string;
    @Column({
        type: "enum",
        enum: UserLanguage,
        default: UserLanguage.ENGLISH,
        })
    userLanguage: UserLanguage;
    @Column({ type: "timestamp"})
    created_at: Date;
    @Column({ type: "timestamp"})
    updated_at: Date;

      // ─── Relationships ───────────────────────────
      
      @OneToOne(() => Client, (client) => client.user)
  client: Client;

  @OneToOne(() => Technician, (technician) => technician.user)
  technician: Technician;
}


