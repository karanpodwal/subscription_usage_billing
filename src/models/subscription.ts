import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from "typeorm";
// import { ManyToOne } from "typeorm/browser";
import { User } from "./user";
import { Plan } from "./plan";


@Entity()
export class Subscription {
    @PrimaryGeneratedColumn()
    id!: number;

    @ManyToOne(() => User)
    user!: User;

    @ManyToOne(() => Plan)
    plan!: Plan;

    @Column()
    startDate!: Date;

    @Column({ default: true })
    isActive!: boolean;
}