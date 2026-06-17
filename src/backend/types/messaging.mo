import Common "common";

module {
  public type WorkspaceId = Common.WorkspaceId;
  public type UserId = Common.UserId;
  public type ChannelId = Common.ChannelId;
  public type MessageId = Common.MessageId;
  public type Timestamp = Common.Timestamp;
  public type FileId = Common.FileId;

  public type Channel = {
    id : ChannelId;
    workspaceId : WorkspaceId;
    name : Text;
    description : ?Text;
    isDirectMessage : Bool;
    createdBy : UserId;
    createdAt : Timestamp;
  };

  public type Message = {
    id : MessageId;
    channelId : ChannelId;
    authorId : UserId;
    content : Text;
    createdAt : Timestamp;
    editedAt : ?Timestamp;
    fileIds : [FileId];
  };

  public type SharedFile = {
    id : FileId;
    name : Text;
    mimeType : Text;
    size : Nat;
    uploadedBy : UserId;
    uploadedAt : Timestamp;
    url : Text;
  };

  public type VideoCall = {
    id : Nat;
    channelId : ChannelId;
    startedBy : UserId;
    startedAt : Timestamp;
    endedAt : ?Timestamp;
    participants : [UserId];
  };

  public type CreateChannelRequest = {
    workspaceId : WorkspaceId;
    name : Text;
    description : ?Text;
    isDirectMessage : Bool;
  };

  public type SendMessageRequest = {
    channelId : ChannelId;
    content : Text;
    fileIds : [FileId];
  };

  public type SearchMessagesRequest = {
    workspaceId : WorkspaceId;
    searchQuery : Text;
    channelId : ?ChannelId;
  };

  public type SearchMessagesResult = {
    messages : [Message];
    totalCount : Nat;
  };
};
