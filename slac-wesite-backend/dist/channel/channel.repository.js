var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { ChannelEntity } from './entity/channel.entity.js';
import { Repository } from 'typeorm/repository/Repository.js';
import { WorkspaceEntity } from '../workspace/entity/workspace.entity.js';
let ChannelRepository = class ChannelRepository {
    channelRepository;
    workspaceRepository;
    constructor(channelRepository, workspaceRepository) {
        this.channelRepository = channelRepository;
        this.workspaceRepository = workspaceRepository;
    }
    async getWorkspaceWithMembers(workspaceId) {
        return await this.workspaceRepository.findOne({
            where: { id: workspaceId },
            relations: { members: { user: true } },
        });
    }
    async findDirectChannel(workspaceId, dmUserA, dmUserB) {
        return await this.channelRepository.findOne({
            where: {
                isDirect: true,
                dmUserA,
                dmUserB,
                workspace: { id: workspaceId },
            },
        });
    }
    async createChannel(channelData) {
        const channel = this.channelRepository.create(channelData);
        await this.channelRepository.save(channel);
        return channel;
    }
    async getAllChannels() {
        return await this.channelRepository.find();
    }
    async getChannelById(channelId) {
        return await this.channelRepository.findOne({ where: { id: channelId } });
    }
    async updateChannel(channelId, updateData) {
        return await this.channelRepository.update(channelId, updateData);
    }
    async deleteChannel(channelId) {
        await this.channelRepository.delete(channelId);
    }
    async getChannelWithAllDetails(channelId) {
        return await this.channelRepository.findOne({
            where: {
                id: channelId,
            },
            relations: {
                workspace: {
                    members: {
                        user: true,
                    },
                },
                messages: true,
            },
        });
    }
};
ChannelRepository = __decorate([
    Injectable(),
    __param(0, InjectRepository(ChannelEntity)),
    __param(1, InjectRepository(WorkspaceEntity)),
    __metadata("design:paramtypes", [Repository,
        Repository])
], ChannelRepository);
export { ChannelRepository };
//# sourceMappingURL=channel.repository.js.map