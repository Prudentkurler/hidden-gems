// Player Types
export interface Player {
  id: string
  name: string
  age: number
  position: string
  region: string
  club: string
  height_cm: number
  videos: Video[]
  endorsements: Endorsement[]
  stats: PlayerStats
  verified: boolean
  avatar?: string
  bio?: string
  contact?: ContactInfo
  created_at: string
  updated_at: string
}

export interface Video {
  id: string
  title: string
  url: string
  thumbnail: string
  duration: number
  captions?: string[]
  upload_status: 'pending' | 'processing' | 'ready' | 'error'
  created_at: string
}

export interface Endorsement {
  id: string
  by: string
  role: string
  text: string
  verified: boolean
  created_at: string
}

export interface PlayerStats {
  goals: number
  assists: number
  appearances: number
  yellow_cards?: number
  red_cards?: number
  minutes_played?: number
}

export interface ContactInfo {
  phone?: string
  email?: string
  agent?: string
  agent_contact?: string
}

// User & Auth Types
export interface User {
  id: string
  name: string
  email: string
  role: UserRole
  avatar?: string
  verified: boolean
  created_at: string
  settings: UserSettings
}

export type UserRole = 'player' | 'scout' | 'club' | 'sponsor' | 'admin' | 'moderator'

export interface UserSettings {
  notifications: {
    email: boolean
    push: boolean
    marketing: boolean
  }
  privacy: {
    profile_visible: boolean
    contact_visible: boolean
  }
  language: string
}

// Dashboard & Analytics Types
export interface KPIData {
  registered_players: number
  active_scouts: number
  trials_posted: number
  players_signed: number
  avg_player_age: number
  most_common_position: string
}

export interface RegionalData {
  region: string
  player_count: number
  scout_count: number
  trial_count: number
}

// Messaging Types
export interface Message {
  id: string
  thread_id: string
  sender_id: string
  sender_name: string
  content: string
  created_at: string
  read: boolean
}

export interface MessageThread {
  id: string
  participants: User[]
  last_message: Message
  unread_count: number
  created_at: string
}

// Notification Types
export interface Notification {
  id: string
  user_id: string
  type: NotificationType
  title: string
  message: string
  read: boolean
  action_url?: string
  created_at: string
}

export type NotificationType = 'invite' | 'message' | 'verification' | 'system' | 'trial_posted'

// Filter & Search Types
export interface PlayerFilters {
  position?: string[]
  age_range?: [number, number]
  region?: string[]
  height_range?: [number, number]
  verified_only?: boolean
  has_video?: boolean
}

export interface SearchParams {
  query?: string
  filters?: PlayerFilters
  sort?: 'newest' | 'oldest' | 'name' | 'age'
  page?: number
  limit?: number
}

// Upload Types
export interface UploadProgress {
  id: string
  file_name: string
  progress: number
  status: 'queued' | 'uploading' | 'processing' | 'complete' | 'error'
  error_message?: string
}

// Admin & Moderation Types
export interface ModerationItem {
  id: string
  type: 'player' | 'video' | 'comment'
  item_id: string
  reported_by: string
  reason: string
  status: 'pending' | 'approved' | 'rejected'
  created_at: string
  moderator_notes?: string
}

export interface AuditLogEntry {
  id: string
  user_id: string
  action: string
  resource_type: string
  resource_id: string
  details: Record<string, any>
  created_at: string
}

// Billing Types
export interface BillingInvoice {
  id: string
  user_id: string
  amount: number
  currency: string
  status: 'pending' | 'paid' | 'failed'
  plan: string
  created_at: string
  due_date: string
}

// Component Props Types
export interface PlayerCardProps {
  player: Player
  onShortlist?: (playerId: string) => void
  onContact?: (playerId: string) => void
  showActions?: boolean
}

export interface VideoPlayerProps {
  src: string
  poster: string
  captions?: string[]
  lowBandwidth?: boolean
  autoplay?: boolean
  controls?: boolean
}

export interface FiltersPanelProps {
  filters: PlayerFilters
  onFiltersChange: (filters: PlayerFilters) => void
  loading?: boolean
}
