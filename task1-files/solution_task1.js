export function getRequests(zones, previousStates = {}, hysteresis = 5) {

    let states = {};
    let invalid_zones = [];
    let register = 0;

    for (let i = 0; i < zones.length; i++) {

        let zone = zones[i];
        let id = zone.id;
        let hum = zone.hum;
        let target = zone.target;

        let request = false;

        if (!Number.isFinite(hum) || hum < 1 || hum > 99) {
            invalid_zones.push(id);
        }

        else if (zone.enabled) {
            if (previousStates[id] === false) {
                request = hum <= target - hysteresis;
            }

            else {
                request = hum < target;
            }
        }

        states[id] = request;

        if (request) {
            register += 2 ** i;
        }
    }

    return {
        zones: states,
        system_request: register > 0,
        register: register,
        invalid_zones: invalid_zones
    };
}