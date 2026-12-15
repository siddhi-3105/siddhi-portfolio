import { Shield, Network, Terminal, KeyRound } from "lucide-react";
export const skillIcon = (n: string) => ({ shield: <Shield size={22} />, network: <Network size={22} />, terminal: <Terminal size={22} />, key: <KeyRound size={22} /> } as Record<string, React.ReactElement>)[n];
