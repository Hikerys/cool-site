(() => {
  const moscowClock = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/Moscow',
    month: 'numeric',
    day: 'numeric',
    hour: 'numeric',
    minute: 'numeric',
    second: 'numeric',
    hourCycle: 'h23',
  });
  const dayInMilliseconds = 24 * 60 * 60 * 1000;
  let midnightTimer;

  function updateSeason() {
    const now = new Date();
    const { month, day, hour, minute, second } = Object.fromEntries(
      moscowClock.formatToParts(now).map(({ type, value }) => [type, Number(value)]),
    );
    const birthday = month === 12 && day === 10;
    const winter = (month === 12 && day >= 11) || (month === 1 && day <= 25);
    document.documentElement.dataset.season = birthday ? 'birthday' : winter ? 'winter' : 'regular';

    const elapsedToday = ((hour * 60 + minute) * 60 + second) * 1000 + now.getMilliseconds();
    clearTimeout(midnightTimer);
    midnightTimer = setTimeout(updateSeason, dayInMilliseconds - elapsedToday);
  }

  updateSeason();
  window.addEventListener('pageshow', updateSeason);
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) updateSeason();
  });
})();
