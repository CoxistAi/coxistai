export type ConnectNodeId = 'youtube' | 'instagram' | 'facebook'

export interface ConnectNodeData {
  id: ConnectNodeId
  name: string
  description: string
}
