import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface LoginRequest {
    password?: string;
    email?: string;
    authProvider: AuthProvider;
}
export type Timestamp = bigint;
export interface Workspace {
    id: WorkspaceId;
    ownerId: UserId;
    name: string;
    createdAt: Timestamp;
    description?: string;
}
export type ChannelId = bigint;
export interface User {
    id: UserId;
    principal?: Principal;
    displayName?: string;
    createdAt: Timestamp;
    email?: string;
    avatarUrl?: string;
    authProvider: AuthProvider;
    passwordHash?: string;
}
export interface Channel {
    id: ChannelId;
    isDirectMessage: boolean;
    name: string;
    createdAt: Timestamp;
    createdBy: UserId;
    description?: string;
    workspaceId: WorkspaceId;
}
export interface CreateChannelRequest {
    isDirectMessage: boolean;
    name: string;
    description?: string;
    workspaceId: WorkspaceId;
}
export interface SharedFile {
    id: FileId;
    url: string;
    name: string;
    size: bigint;
    mimeType: string;
    uploadedAt: Timestamp;
    uploadedBy: UserId;
}
export type UserId = Principal;
export interface VideoCall {
    id: bigint;
    startedAt: Timestamp;
    startedBy: UserId;
    participants: Array<UserId>;
    channelId: ChannelId;
    endedAt?: Timestamp;
}
export interface Session {
    token: string;
    expiresAt: Timestamp;
    userId: UserId;
}
export interface SendMessageRequest {
    content: string;
    channelId: ChannelId;
    fileIds: Array<FileId>;
}
export type MessageId = bigint;
export interface SearchMessagesResult {
    messages: Array<Message>;
    totalCount: bigint;
}
export interface RegisterRequest {
    displayName?: string;
    password?: string;
    email?: string;
    authProvider: AuthProvider;
}
export interface Message {
    id: MessageId;
    content: string;
    channelId: ChannelId;
    authorId: UserId;
    createdAt: Timestamp;
    editedAt?: Timestamp;
    fileIds: Array<FileId>;
}
export interface SearchMessagesRequest {
    channelId?: ChannelId;
    workspaceId: WorkspaceId;
    searchQuery: string;
}
export type WorkspaceId = bigint;
export type FileId = bigint;
export interface UpdateWorkspaceRequest {
    id: WorkspaceId;
    name?: string;
    description?: string;
}
export interface CreateWorkspaceRequest {
    name: string;
    description?: string;
}
export interface WorkspaceMember {
    userId: UserId;
    joinedAt: Timestamp;
    role: WorkspaceRole;
    workspaceId: WorkspaceId;
}
export enum AuthProvider {
    internetIdentity = "internetIdentity",
    emailPassword = "emailPassword",
    google = "google"
}
export enum WorkspaceRole {
    member = "member",
    admin = "admin",
    owner = "owner"
}
export interface backendInterface {
    addMember(workspaceId: WorkspaceId, userId: UserId, role: WorkspaceRole): Promise<WorkspaceMember>;
    createChannel(request: CreateChannelRequest): Promise<Channel>;
    createWorkspace(request: CreateWorkspaceRequest): Promise<Workspace>;
    deleteChannel(channelId: ChannelId): Promise<boolean>;
    deleteMessage(messageId: MessageId): Promise<boolean>;
    deleteWorkspace(workspaceId: WorkspaceId): Promise<boolean>;
    editMessage(messageId: MessageId, newContent: string): Promise<Message | null>;
    endVideoCall(callId: bigint): Promise<VideoCall | null>;
    getActiveVideoCall(channelId: ChannelId): Promise<VideoCall | null>;
    getChannel(channelId: ChannelId): Promise<Channel | null>;
    getFiles(channelId: ChannelId): Promise<Array<SharedFile>>;
    getMembers(workspaceId: WorkspaceId): Promise<Array<WorkspaceMember>>;
    getMessages(channelId: ChannelId, limit: bigint, offset: bigint): Promise<Array<Message>>;
    getUser(userId: UserId): Promise<User | null>;
    getWorkspace(workspaceId: WorkspaceId): Promise<Workspace | null>;
    listChannels(workspaceId: WorkspaceId): Promise<Array<Channel>>;
    listWorkspaces(): Promise<Array<Workspace>>;
    login(request: LoginRequest): Promise<Session | null>;
    logout(token: string): Promise<boolean>;
    register(request: RegisterRequest): Promise<User>;
    removeMember(workspaceId: WorkspaceId, userId: UserId): Promise<boolean>;
    searchMessages(request: SearchMessagesRequest): Promise<SearchMessagesResult>;
    sendMessage(request: SendMessageRequest): Promise<Message>;
    startVideoCall(channelId: ChannelId): Promise<VideoCall>;
    updateWorkspace(request: UpdateWorkspaceRequest): Promise<Workspace | null>;
    uploadFile(name: string, mimeType: string, size: bigint, url: string): Promise<SharedFile>;
    validateSession(token: string): Promise<User | null>;
}
