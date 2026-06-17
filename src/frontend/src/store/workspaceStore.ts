import type { Channel, ChannelId, Workspace, WorkspaceId } from "@/backend";
import { create } from "zustand";
import { persist } from "zustand/middleware";

interface WorkspaceState {
  workspaces: Workspace[];
  currentWorkspace: Workspace | null;
  channels: Channel[];
  currentChannel: Channel | null;
  isLoadingWorkspaces: boolean;
  isLoadingChannels: boolean;
  setWorkspaces: (workspaces: Workspace[]) => void;
  setCurrentWorkspace: (workspace: Workspace | null) => void;
  setChannels: (channels: Channel[]) => void;
  setCurrentChannel: (channel: Channel | null) => void;
  setIsLoadingWorkspaces: (loading: boolean) => void;
  setIsLoadingChannels: (loading: boolean) => void;
  addWorkspace: (workspace: Workspace) => void;
  removeWorkspace: (workspaceId: WorkspaceId) => void;
  addChannel: (channel: Channel) => void;
  removeChannel: (channelId: ChannelId) => void;
  updateChannel: (channelId: ChannelId, updates: Partial<Channel>) => void;
  clearWorkspaceState: () => void;
}

export const useWorkspaceStore = create<WorkspaceState>()(
  persist(
    (set) => ({
      workspaces: [],
      currentWorkspace: null,
      channels: [],
      currentChannel: null,
      isLoadingWorkspaces: false,
      isLoadingChannels: false,

      setWorkspaces: (workspaces) => set({ workspaces }),

      setCurrentWorkspace: (currentWorkspace) =>
        set({
          currentWorkspace,
          currentChannel: null,
          channels: [],
        }),

      setChannels: (channels) => set({ channels }),

      setCurrentChannel: (currentChannel) => set({ currentChannel }),

      setIsLoadingWorkspaces: (isLoadingWorkspaces) =>
        set({ isLoadingWorkspaces }),

      setIsLoadingChannels: (isLoadingChannels) => set({ isLoadingChannels }),

      addWorkspace: (workspace) =>
        set((state) => ({
          workspaces: [...state.workspaces, workspace],
        })),

      removeWorkspace: (workspaceId) =>
        set((state) => ({
          workspaces: state.workspaces.filter((w) => w.id !== workspaceId),
          currentWorkspace:
            state.currentWorkspace?.id === workspaceId
              ? null
              : state.currentWorkspace,
          channels:
            state.currentWorkspace?.id === workspaceId ? [] : state.channels,
          currentChannel:
            state.currentWorkspace?.id === workspaceId
              ? null
              : state.currentChannel,
        })),

      addChannel: (channel) =>
        set((state) => ({
          channels: [...state.channels, channel],
        })),

      removeChannel: (channelId) =>
        set((state) => ({
          channels: state.channels.filter((c) => c.id !== channelId),
          currentChannel:
            state.currentChannel?.id === channelId
              ? null
              : state.currentChannel,
        })),

      updateChannel: (channelId, updates) =>
        set((state) => ({
          channels: state.channels.map((c) =>
            c.id === channelId ? { ...c, ...updates } : c,
          ),
          currentChannel:
            state.currentChannel?.id === channelId
              ? { ...state.currentChannel, ...updates }
              : state.currentChannel,
        })),

      clearWorkspaceState: () =>
        set({
          workspaces: [],
          currentWorkspace: null,
          channels: [],
          currentChannel: null,
          isLoadingWorkspaces: false,
          isLoadingChannels: false,
        }),
    }),
    {
      name: "pearl-workspace-storage",
      partialize: (state) => ({
        workspaces: state.workspaces,
        currentWorkspace: state.currentWorkspace,
        currentChannel: state.currentChannel,
      }),
    },
  ),
);
