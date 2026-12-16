import { Field, InputType, Int } from '@nestjs/graphql';
import { IsInt, IsOptional, IsString } from 'class-validator';

@InputType()
export class MessageParams {
  @Field(() => Int)
  @IsInt()
  channelId?: number;

  @Field(() => Int, { nullable: true })
  @IsOptional()
  @IsInt()
  workspaceId?: number;

  @Field(() => Int, { nullable: true })
  @IsOptional()
  @IsInt()
  userId?: number;
}

@InputType()
export class MessageInput {
  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  body?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  image?: string;

  @Field(() => Int)
  @IsInt()
  channelId: number;
}
