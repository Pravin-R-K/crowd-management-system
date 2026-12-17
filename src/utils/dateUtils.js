const getSiteDate = (timeZone) => {
  const dateParts = new Intl.DateTimeFormat("en-US", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());

  const year = dateParts.find((part) => part.type === "year").value;
  const month = dateParts.find((part) => part.type === "month").value;
  const day = dateParts.find((part) => part.type === "day").value;

  return `${year}-${month}-${day}`;
};

const getSiteDayRange = (timeZone, selectedDate) => {
  // Use the selected date or today's date in the site's timezone.
  const date = selectedDate || getSiteDate(timeZone);

  const [year, month, day] = date.split("-").map(Number);

  // Convert local midnight into UTC.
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

  // Calculate the next calendar day's local midnight.
  const nextDay = new Date(Date.UTC(year, month - 1, day + 1));

  const nextMidnight = getUtcMidnight(
    nextDay.getUTCFullYear(),
    nextDay.getUTCMonth() + 1,
    nextDay.getUTCDate(),
  );

  return {
    fromUtc,
    toUtc: nextMidnight - 1,
  };
};

export { getSiteDate };
export default getSiteDayRange;
