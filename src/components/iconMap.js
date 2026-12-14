import { Brain, Train, Shield, Cpu, Code2, Bot, Rocket, Globe, Database, Camera, Mic } from 'lucide-react'

export const ICONS = { brain: Brain, train: Train, shield: Shield, cpu: Cpu, code: Code2, bot: Bot, rocket: Rocket, globe: Globe, database: Database, camera: Camera, mic: Mic }
export const getIcon = (key) => ICONS[key] || Rocket

export const STATUS = {
    ongoing: { label: 'Ongoing', color: '#4ade80', pulse: true },
    completed: { label: 'Completed', color: '#4f8ef7', pulse: false },
    paused: { label: 'On Hold', color: '#f59e0b', pulse: false },
}