import { redirect } from "next/navigation";
import { getActiveUnitsByService } from "@/app/config/units.config";

export default function EstruturaRtRedirect() {
    const firstUnit = getActiveUnitsByService("SRT")[0];
    redirect(firstUnit ? firstUnit.structurePath : "/unidades?servico=SRT");
}
