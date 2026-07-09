export type Kpi = {
  id: string
  label: string
  value: number
  prefix?: string
  suffix?: string
  delta: number
  trend: 'up' | 'down'
  spark: number[]
  accent: 'primary' | 'secondary' | 'accent' | 'warning'
}

export const kpis: Kpi[] = [
  {
    id: 'customers',
    label: 'Customers',
    value: 2847,
    delta: 12.4,
    trend: 'up',
    accent: 'secondary',
    spark: [18, 22, 20, 28, 26, 33, 30, 38, 42, 47],
  },
  {
    id: 'equipment',
    label: 'Equipment',
    value: 1284,
    prefix: '',
    delta: 3.1,
    trend: 'up',
    accent: 'accent',
    spark: [40, 38, 42, 41, 44, 46, 45, 48, 50, 52],
  },
  {
    id: 'orders',
    label: 'Open Service Orders',
    value: 342,
    delta: 5.8,
    trend: 'down',
    accent: 'warning',
    spark: [60, 58, 55, 52, 50, 48, 46, 44, 43, 41],
  },
  {
    id: 'revenue',
    label: 'Monthly Revenue',
    value: 486200,
    prefix: '$',
    delta: 18.2,
    trend: 'up',
    accent: 'primary',
    spark: [20, 26, 24, 30, 34, 33, 40, 44, 49, 58],
  },
]

export const serviceOrdersSeries = [
  { label: 'Mon', opened: 42, closed: 38 },
  { label: 'Tue', opened: 51, closed: 44 },
  { label: 'Wed', opened: 38, closed: 47 },
  { label: 'Thu', opened: 64, closed: 52 },
  { label: 'Fri', opened: 58, closed: 61 },
  { label: 'Sat', opened: 31, closed: 34 },
  { label: 'Sun', opened: 24, closed: 29 },
]

export const revenueSeries = [
  { label: 'Jan', value: 312 },
  { label: 'Feb', value: 348 },
  { label: 'Mar', value: 336 },
  { label: 'Apr', value: 402 },
  { label: 'May', value: 388 },
  { label: 'Jun', value: 441 },
  { label: 'Jul', value: 428 },
  { label: 'Aug', value: 486 },
]

export const equipmentStatus = [
  { label: 'Operational', value: 68, color: 'var(--secondary)' },
  { label: 'Maintenance', value: 21, color: 'var(--warning)' },
  { label: 'Offline', value: 11, color: 'var(--primary)' },
]

export type Activity = {
  id: string
  user: string
  action: string
  target: string
  time: string
  type: 'order' | 'customer' | 'equipment' | 'finance'
}

export const activities: Activity[] = [
  {
    id: 'a1',
    user: 'Mara Ellison',
    action: 'closed service order',
    target: 'SO-4821',
    time: '2m ago',
    type: 'order',
  },
  {
    id: 'a2',
    user: 'Devin Park',
    action: 'added new customer',
    target: 'Northwind Ltd.',
    time: '18m ago',
    type: 'customer',
  },
  {
    id: 'a3',
    user: 'System',
    action: 'flagged equipment',
    target: 'Compressor #12',
    time: '41m ago',
    type: 'equipment',
  },
  {
    id: 'a4',
    user: 'Lena Ortiz',
    action: 'issued invoice',
    target: 'INV-2213 · $12,400',
    time: '1h ago',
    type: 'finance',
  },
  {
    id: 'a5',
    user: 'Kofi Mensah',
    action: 'scheduled maintenance',
    target: 'Line B Overhaul',
    time: '2h ago',
    type: 'equipment',
  },
]

export type Customer = {
  id: string
  name: string
  company: string
  plan: 'Enterprise' | 'Business' | 'Starter'
  status: 'active' | 'pending' | 'churned'
  value: string
  initials: string
}

export const customers: Customer[] = [
  {
    id: 'c1',
    name: 'Aria Sundqvist',
    company: 'Meridian Group',
    plan: 'Enterprise',
    status: 'active',
    value: '$48,200',
    initials: 'AS',
  },
  {
    id: 'c2',
    name: 'Julian Reyes',
    company: 'Halcyon Foods',
    plan: 'Business',
    status: 'active',
    value: '$21,900',
    initials: 'JR',
  },
  {
    id: 'c3',
    name: 'Noor Haddad',
    company: 'Vertex Robotics',
    plan: 'Enterprise',
    status: 'pending',
    value: '$63,500',
    initials: 'NH',
  },
  {
    id: 'c4',
    name: 'Sofia Marchetti',
    company: 'Lumen Retail',
    plan: 'Starter',
    status: 'active',
    value: '$4,100',
    initials: 'SM',
  },
  {
    id: 'c5',
    name: 'Ethan Brooks',
    company: 'Cobalt Mining',
    plan: 'Business',
    status: 'churned',
    value: '$0',
    initials: 'EB',
  },
]

export type ScheduleItem = {
  id: string
  time: string
  title: string
  meta: string
  tone: 'primary' | 'secondary' | 'accent' | 'warning'
}

export const schedule: ScheduleItem[] = [
  {
    id: 's1',
    time: '09:00',
    title: 'On-site diagnostics',
    meta: 'Vertex Robotics · Team B',
    tone: 'secondary',
  },
  {
    id: 's2',
    time: '11:30',
    title: 'Quarterly account review',
    meta: 'Meridian Group',
    tone: 'accent',
  },
  {
    id: 's3',
    time: '14:00',
    title: 'Compressor #12 repair',
    meta: 'Priority · SLA 4h',
    tone: 'primary',
  },
  {
    id: 's4',
    time: '16:15',
    title: 'Finance sync',
    meta: 'Invoicing & payments',
    tone: 'warning',
  },
]

export type Notification = {
  id: string
  title: string
  detail: string
  time: string
  unread: boolean
}

export const notifications: Notification[] = [
  {
    id: 'n1',
    title: 'SLA breach risk',
    detail: 'SO-4790 approaching deadline in 45 min',
    time: '5m',
    unread: true,
  },
  {
    id: 'n2',
    title: 'Payment received',
    detail: 'Meridian Group paid INV-2198',
    time: '1h',
    unread: true,
  },
  {
    id: 'n3',
    title: 'New teammate',
    detail: 'Kofi Mensah joined Operations',
    time: '3h',
    unread: false,
  },
]
