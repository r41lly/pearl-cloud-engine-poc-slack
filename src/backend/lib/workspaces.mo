import Debug "mo:core/Debug";
import Text "mo:core/Text";
import Order "mo:core/Order";
import Array "mo:core/Array";
import Map "mo:core/Map";
import List "mo:core/List";
import Principal "mo:core/Principal";
import Types "../types/workspaces";

module {
  public type Workspace = Types.Workspace;
  public type WorkspaceMember = Types.WorkspaceMember;
  public type WorkspaceRole = Types.WorkspaceRole;
  public type CreateWorkspaceRequest = Types.CreateWorkspaceRequest;
  public type UpdateWorkspaceRequest = Types.UpdateWorkspaceRequest;

  public func createWorkspace(
    workspaces : Map.Map<Types.WorkspaceId, Workspace>,
    members : Map.Map<Text, WorkspaceMember>,
    request : CreateWorkspaceRequest,
    caller : Principal,
    nextWorkspaceId : { var nextId : Nat }
  ) : Workspace {
    let id = nextWorkspaceId.nextId;
    nextWorkspaceId.nextId += 1;
    let workspace : Workspace = {
      id;
      name = request.name;
      description = request.description;
      ownerId = caller;
      createdAt = 0; // Will be set by caller with Time.now()
    };
    workspaces.add(id, workspace);
    let member : WorkspaceMember = {
      workspaceId = id;
      userId = caller;
      role = #owner;
      joinedAt = 0;
    };
    let key = Nat.toText(id) # ":" # caller.toText();
    members.add(key, member);
    workspace;
  };

  public func updateWorkspace(
    workspaces : Map.Map<Types.WorkspaceId, Workspace>,
    request : UpdateWorkspaceRequest,
    caller : Principal
  ) : ?Workspace {
    switch (workspaces.get(request.id)) {
      case (?existing) {
        if (existing.ownerId != caller) {
          return null;
        };
        let updated : Workspace = {
          existing with
          name = switch (request.name) { case (?n) { n }; case (null) { existing.name } };
          description = switch (request.description) { case (?d) { ?d }; case (null) { existing.description } };
        };
        workspaces.add(request.id, updated);
        ?updated;
      };
      case (null) { null };
    };
  };

  public func deleteWorkspace(
    workspaces : Map.Map<Types.WorkspaceId, Workspace>,
    members : Map.Map<Text, WorkspaceMember>,
    workspaceId : Types.WorkspaceId,
    caller : Principal
  ) : Bool {
    switch (workspaces.get(workspaceId)) {
      case (?existing) {
        if (existing.ownerId != caller) {
          return false;
        };
        // Remove all members for this workspace
        let memberEntries = members.entries();
        for ((key, value) in memberEntries) {
          if (value.workspaceId == workspaceId) {
            members.remove(key);
          };
        };
        workspaces.remove(workspaceId);
        true;
      };
      case (null) { false };
    };
  };

  public func getWorkspace(
    workspaces : Map.Map<Types.WorkspaceId, Workspace>,
    workspaceId : Types.WorkspaceId
  ) : ?Workspace {
    workspaces.get(workspaceId);
  };

  public func listWorkspaces(
    workspaces : Map.Map<Types.WorkspaceId, Workspace>,
    members : Map.Map<Text, WorkspaceMember>,
    userId : Types.UserId
  ) : [Workspace] {
    let memberEntries = members.entries();
    let result = List.empty<Workspace>();
    for ((_key, value) in memberEntries) {
      if (value.userId == userId) {
        switch (workspaces.get(value.workspaceId)) {
          case (?workspace) { result.add(workspace) };
          case (null) {};
        };
      };
    };
    result.toArray();
  };

  public func addMember(
    members : Map.Map<Text, WorkspaceMember>,
    workspaceId : Types.WorkspaceId,
    userId : Types.UserId,
    role : WorkspaceRole
  ) : WorkspaceMember {
    let member : WorkspaceMember = {
      workspaceId;
      userId;
      role;
      joinedAt = 0;
    };
    let key = Nat.toText(workspaceId) # ":" # userId.toText();
    members.add(key, member);
    member;
  };

  public func removeMember(
    members : Map.Map<Text, WorkspaceMember>,
    workspaceId : Types.WorkspaceId,
    userId : Types.UserId,
    caller : Principal
  ) : Bool {
    // Check if caller is owner or admin of the workspace
    let callerKey = Nat.toText(workspaceId) # ":" # caller.toText();
    switch (members.get(callerKey)) {
      case (?callerMember) {
        if (callerMember.role == #owner or callerMember.role == #admin) {
          // Cannot remove the owner
          let targetKey = Nat.toText(workspaceId) # ":" # userId.toText();
          switch (members.get(targetKey)) {
            case (?targetMember) {
              if (targetMember.role == #owner) {
                return false;
              };
              members.remove(targetKey);
              true;
            };
            case (null) { false };
          };
        } else {
          false;
        };
      };
      case (null) { false };
    };
  };

  public func getMembers(
    members : Map.Map<Text, WorkspaceMember>,
    workspaceId : Types.WorkspaceId
  ) : [WorkspaceMember] {
    let result = List.empty<WorkspaceMember>();
    let memberEntries = members.entries();
    for ((_key, value) in memberEntries) {
      if (value.workspaceId == workspaceId) {
        result.add(value);
      };
    };
    result.toArray();
  };
};
