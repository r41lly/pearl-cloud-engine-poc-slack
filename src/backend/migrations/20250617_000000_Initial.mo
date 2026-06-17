import Map "mo:core/Map";
import Principal "mo:core/Principal";

module {
  type OldActor = {};

  type WorkspaceId = Nat;
  type UserId = Principal;
  type ChannelId = Nat;
  type MessageId = Nat;
  type Timestamp = Nat;
  type FileId = Nat;

  type WorkspaceRole = {
    #owner;
    #admin;
    #member;
  };

  type Workspace = {
    id : WorkspaceId;
    name : Text;
    description : ?Text;
    ownerId : UserId;
    createdAt : Timestamp;
  };

  type WorkspaceMember = {
    workspaceId : WorkspaceId;
    userId : UserId;
    role : WorkspaceRole;
    joinedAt : Timestamp;
  };

  type AuthProvider = {
    #internetIdentity;
    #emailPassword;
    #google;
  };

  type User = {
    id : UserId;
    principal : ?Principal;
    email : ?Text;
    displayName : ?Text;
    avatarUrl : ?Text;
    authProvider : AuthProvider;
    passwordHash : ?Text;
    createdAt : Timestamp;
  };

  type Session = {
    userId : UserId;
    token : Text;
    expiresAt : Timestamp;
  };

  type Channel = {
    id : ChannelId;
    workspaceId : WorkspaceId;
    name : Text;
    description : ?Text;
    isDirectMessage : Bool;
    createdBy : UserId;
    createdAt : Timestamp;
  };

  type Message = {
    id : MessageId;
    channelId : ChannelId;
    authorId : UserId;
    content : Text;
    createdAt : Timestamp;
    editedAt : ?Timestamp;
    fileIds : [FileId];
  };

  type SharedFile = {
    id : FileId;
    name : Text;
    mimeType : Text;
    size : Nat;
    uploadedBy : UserId;
    uploadedAt : Timestamp;
    url : Text;
  };

  type VideoCall = {
    id : Nat;
    channelId : ChannelId;
    startedBy : UserId;
    startedAt : Timestamp;
    endedAt : ?Timestamp;
    participants : [UserId];
  };

  type NewActor = {
    workspaces : Map.Map<WorkspaceId, Workspace>;
    members : Map.Map<Text, WorkspaceMember>;
    users : Map.Map<UserId, User>;
    sessions : Map.Map<Text, Session>;
    channels : Map.Map<ChannelId, Channel>;
    messages : Map.Map<MessageId, Message>;
    files : Map.Map<FileId, SharedFile>;
    videoCalls : Map.Map<Nat, VideoCall>;
    nextWorkspaceId : { var nextId : Nat };
    nextChannelId : { var nextId : Nat };
    nextMessageId : { var nextId : Nat };
    nextFileId : { var nextId : Nat };
    nextCallId : { var nextId : Nat };
  };

  public func migration(old : OldActor) : NewActor {
    {
      workspaces = Map.empty<WorkspaceId, Workspace>();
      members = Map.empty<Text, WorkspaceMember>();
      users = Map.empty<UserId, User>();
      sessions = Map.empty<Text, Session>();
      channels = Map.empty<ChannelId, Channel>();
      messages = Map.empty<MessageId, Message>();
      files = Map.empty<FileId, SharedFile>();
      videoCalls = Map.empty<Nat, VideoCall>();
      nextWorkspaceId = { var nextId = 0 };
      nextChannelId = { var nextId = 0 };
      nextMessageId = { var nextId = 0 };
      nextFileId = { var nextId = 0 };
      nextCallId = { var nextId = 0 };
    };
  };
};
