function formatTime(totalSeconds) {
    if (
        !Number.isFinite(totalSeconds) ||
        totalSeconds < 0
    ) {
        return "--:--";
    }

    totalSeconds =
        Math.round(totalSeconds);

    const minutes =
        Math.floor(
            totalSeconds / 60
        );

    const seconds =
        totalSeconds % 60;

    return (
        minutes
            .toString()
            .padStart(2, "0") +
        ":" +
        seconds
            .toString()
            .padStart(2, "0")
    );
}
if (typeof module === "object") {
    module.exports.formatTime = formatTime
}
