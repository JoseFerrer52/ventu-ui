import { IconType } from "react-icons";
import {
  LuBan,
  LuRefreshCw,
  LuCircleCheck,
  LuCircleHelp,
  LuHourglass
} from "react-icons/lu";

interface StatusStyles {
  background: string;
  textColor: string;
  icon: IconType;
  amountClass: string;
}

const STATUS_STYLES: Record<string, StatusStyles> = {
  "En proceso": {
    background: "bg-process-background",
    textColor: "text-process-text",
    icon: LuRefreshCw,
    amountClass: "text-sale-no-paid-text"
  },
  "Anulada": {
    background: "bg-null-background",
    textColor: "text-null-text",
    icon: LuBan,
    amountClass: "text-sale-no-paid-text"
  },
  "Finalizada": {
    background: "bg-finished-background",
    textColor: "text-finished-text",
    icon: LuCircleCheck,
    amountClass: "text-sale-paid-text"
  },
  "En espera": {
    background: "bg-wait-background",
    textColor: "text-wait-text",
    icon: LuHourglass,
    amountClass: "text-sale-no-paid-text"
  },
  default: {
    background: "bg-default-background",
    textColor: "text-default-text",
    icon: LuCircleHelp,
    amountClass: "text-sale-no-paid-text"
  },
};

// Nuestro valor por defecto en caso de que el status no se reconozca.
const DEFAULT_STYLES = STATUS_STYLES["En Curso"];

/**
 * Devuelve un objeto con las clases de CSS correspondientes al estado de un proyecto.
 * @param status - El estado actual del proyecto (ej. "En Curso").
 */
export function getProjectStatusStyles(status: string): StatusStyles {
  return STATUS_STYLES[status] || DEFAULT_STYLES;
}
