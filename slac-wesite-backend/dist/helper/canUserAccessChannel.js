import { isUserMemberOfWorkspace } from './isUserMemberOfWorkspace.js';
export function canUserAccessChannel(channel, userId) {
    if (!channel?.workspace || !isUserMemberOfWorkspace(channel.workspace, userId)) {
        return false;
    }
    if (!channel.isDirect) {
        return true;
    }
    return channel.dmUserA === userId || channel.dmUserB === userId;
}
//# sourceMappingURL=canUserAccessChannel.js.map