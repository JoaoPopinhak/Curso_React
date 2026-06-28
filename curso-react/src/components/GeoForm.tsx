import { Circlo } from "./Circlo";
import { Square } from "./Square";

export const GeoForm = () => {
    return(
        <div>
            <h3>Formas geometricas</h3>
            <div className="flex gap-2 border-2 p-3">
                <Square/>
                <Circlo/>
            </div>
        </div>
    );
}