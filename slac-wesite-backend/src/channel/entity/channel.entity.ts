import { Column, CreateDateColumn, Entity, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn,ManyToOne,JoinColumn} from "typeorm";
import { MessageEntity } from "../../message/entity/message.entity.js";
import type { Relation } from "typeorm";
import { WorkspaceEntity } from "../../workspace/entity/workspace.entity.js";

@Entity({name:'channels'})
export class ChannelEntity{
    @PrimaryGeneratedColumn()
    id:number;

    @Column()
    name:string

    @Column({ default: false })
    isDirect:boolean

    @Column({ type: 'int', nullable: true })
    dmUserA:number | null

    @Column({ type: 'int', nullable: true })
    dmUserB:number | null


    @CreateDateColumn()
    createdAt:Date

    @UpdateDateColumn()
    updatedAt:Date

    @OneToMany(()=>MessageEntity,(message)=>message.channel)
    messages:Relation<MessageEntity[]>

    @ManyToOne(() => WorkspaceEntity, (workspace) => workspace.channels,{onDelete:'CASCADE'})
   @JoinColumn({ name: 'workspace_id' })
   workspace: Relation<WorkspaceEntity>
}