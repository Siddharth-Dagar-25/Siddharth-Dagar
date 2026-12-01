const clock = document.querySelector("#clock");

if (clock) {
    const timeFormat = new Intl.DateTimeFormat("en-US", {
        timeZone: "UTC",
        hour: "numeric",
        minute: "2-digit",
        second: "2-digit",
        hour12: true,
    });

    const renderClock = () => {
        clock.textContent = `${timeFormat.format(new Date())} UTC`;
    };

    renderClock();
    window.setInterval(renderClock, 1000);
}

const year = new Intl.DateTimeFormat("en-US", {
    timeZone: "UTC",
    year: "numeric",
}).format(new Date());

document.querySelectorAll("[data-year]").forEach((element) => {
    element.textContent = year;
});
