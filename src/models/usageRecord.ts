import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn } from "typeorm";
import { User } from "./user";



@Entity()
export class UsageRecord {
    @PrimaryGeneratedColumn()
    id!: number;

    @ManyToOne(() => User)
    user!: User;

    @Column()
    action!: string;

    @Column()
    usedUnits!: number;

    @CreateDateColumn()
    createdAt!: Date;
}