import Common "common";

module {
  public type WorkspaceId = Common.WorkspaceId;
  public type UserId = Common.UserId;
  public type Timestamp = Common.Timestamp;

  public type Workspace = {
    id : WorkspaceId;
    name : Text;
    description : ?Text;
    ownerId : UserId;
    createdAt : Timestamp;
  };

  public type WorkspaceMember = {
    workspaceId : WorkspaceId;
    userId : UserId;
    role : WorkspaceRole;
    joinedAt : Timestamp;
  };

  public type WorkspaceRole = {
    #owner;
    #admin;
    #member;
  };

  public type CreateWorkspaceRequest = {
    name : Text;
    description : ?Text;
  };

  public type UpdateWorkspaceRequest = {
    id : WorkspaceId;
    name : ?Text;
    description : ?Text;
  };
};
