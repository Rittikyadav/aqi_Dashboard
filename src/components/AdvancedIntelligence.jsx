import RootCausePanel from "./RootCausePanel";
import ForecastEngine from "./ForecastEngine";
import DeviceHealth from "./DeviceHealth";

import Grid3 from "./common/Grid3";

function AdvancedIntelligence() {
    return (
        <Grid3 className="mb-6">

            <RootCausePanel />

            <ForecastEngine />

            <DeviceHealth />

        </Grid3>
    );
}

export default AdvancedIntelligence;