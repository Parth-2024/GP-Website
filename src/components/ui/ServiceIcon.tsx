import {
  BrainCircuit,
  CloudCog,
  Code2,
  ServerCog,
  Workflow,
} from "lucide-react";
import { ServiceIconName } from "@/types";

interface ServiceIconProps {
  name: ServiceIconName;
  className?: string;
}

export function ServiceIcon({ name, className = "h-6 w-6" }: ServiceIconProps) {
  switch (name) {
    case "Code2":
      return <Code2 className={className} aria-hidden="true" />;
    case "Workflow":
      return <Workflow className={className} aria-hidden="true" />;
    case "BrainCircuit":
      return <BrainCircuit className={className} aria-hidden="true" />;
    case "CloudCog":
      return <CloudCog className={className} aria-hidden="true" />;
    case "ServerCog":
      return <ServerCog className={className} aria-hidden="true" />;
  }
}
