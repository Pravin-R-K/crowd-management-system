const getSiteDayRange = (timeZone) => {
    // Get the current date in the selected site's timezone
    const now = new Date();

    const dateParts = new Intl.DateTimeFormat("en-US", {
        timeZone,
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
    }).formatToParts(now);

    const year = Number(dateParts.find((part) => part.type === "year").value);

    const month = Number(dateParts.find((part) => part.type === "month").value);

    const day = Number(dateParts.find((part) => part.type === "day").value);

    // Convert a site's local midnight into a UTC timestamp
    const getUtcMidnight = (year, month, day) => {
        const targetUtc = Date.UTC(year, month - 1, day);

        let utcGuess = targetUtc;

        for (let i = 0; i < 3; i++) {
            const parts = new Intl.DateTimeFormat("en-US", {
                timeZone,
                year: "numeric",
                month: "2-digit",
                day: "2-digit",
                hour: "2-digit",
                minute: "2-digit",
                second: "2-digit",
                hourCycle: "h23",
            }).formatToParts(new Date(utcGuess));

            const values = {};

            parts.forEach((part) => {
                values[part.type] = Number(part.value);
            });

            const representedUtc = Date.UTC(
                values.year,
                values.month - 1,
                values.day,
                values.hour,
                values.minute,
                values.second,
            );

            utcGuess += targetUtc - representedUtc;
        }

        return utcGuess;
    };

    const fromUtc = getUtcMidnight(year, month, day);

    // Calculate the next local calendar day
    const nextDay = new Date(Date.UTC(year, month - 1, day + 1));

    const toUtc =
        getUtcMidnight(
            nextDay.getUTCFullYear(),
            nextDay.getUTCMonth() + 1,
            nextDay.getUTCDate(),
        ) - 1;

    return {
        fromUtc,
        toUtc,
    };
};

export default getSiteDayRange;
