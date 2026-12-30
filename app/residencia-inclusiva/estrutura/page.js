import { redirect } from "next/navigation";
import { getActiveUnitsByService } from "@/app/config/units.config";

export default function EstruturaRiRedirect() {
    const firstUnit = getActiveUnitsByService("SRI")[0];
    redirect(firstUnit ? firstUnit.structurePath : "/unidades?servico=SRI");
}
