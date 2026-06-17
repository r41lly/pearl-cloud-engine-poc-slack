import Debug "mo:core/Debug";
import Principal "mo:core/Principal";
import Map "mo:core/Map";
import Types "../types/workspaces";
import WorkspacesLib "../lib/workspaces";

mixin (
  workspaces : Map.Map<Types.WorkspaceId, Types.Workspace>,
  members : Map.Map<Text, Types.WorkspaceMember>,
  nextWorkspaceId : { var nextId : Nat }
) {
  public shared ({ caller }) func createWorkspace(request : Types.CreateWorkspaceRequest) : async Types.Workspace {
    WorkspacesLib.createWorkspace(workspaces, members, request, caller, nextWorkspaceId);
  };

  public shared ({ caller }) func updateWorkspace(request : Types.UpdateWorkspaceRequest) : async ?Types.Workspace {
    WorkspacesLib.updateWorkspace(workspaces, request, caller);
  };

  public shared ({ caller }) func deleteWorkspace(workspaceId : Types.WorkspaceId) : async Bool {
    WorkspacesLib.deleteWorkspace(workspaces, members, workspaceId, caller);
  };

  public query func getWorkspace(workspaceId : Types.WorkspaceId) : async ?Types.Workspace {
    WorkspacesLib.getWorkspace(workspaces, workspaceId);
  };

  public shared ({ caller }) func listWorkspaces() : async [Types.Workspace] {
    WorkspacesLib.listWorkspaces(workspaces, members, caller);
  };

  public shared ({ caller }) func addMember(workspaceId : Types.WorkspaceId, userId : Types.UserId, role : Types.WorkspaceRole) : async Types.WorkspaceMember {
    // Verify caller is owner or admin of the workspace
    let callerKey = Nat.toText(workspaceId) # ":" # caller.toText();
    switch (members.get(callerKey)) {
      case (?callerMember) {
        if (callerMember.role == #owner or callerMember.role == #admin) {
          WorkspacesLib.addMember(members, workspaceId, userId, role);
        } else {
          Runtime.trap("Only workspace owners and admins can add members");
        };
      };
      case (null) {
        Runtime.trap("Caller is not a member of this workspace");
      };
    };
  };

  public shared ({ caller }) func removeMember(workspaceId : Types.WorkspaceId, userId : Types.UserId) : async Bool {
    WorkspacesLib.removeMember(members, workspaceId, userId, caller);
  };

  public query func getMembers(workspaceId : Types.WorkspaceId) : async [Types.WorkspaceMember] {
    WorkspacesLib.getMembers(members, workspaceId);
  };
};
