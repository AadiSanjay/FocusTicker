const trackedDomains = new Set([
    "linkedin.com",
    "youtube.com",
    "instagram.com",
    "tiktok.com",
    "reddit.com",
    "twitter.com",
    "facebook.com",
    "pinterest.com",
    "snapchat.com",
    "twitch.tv"
]);

export function getTrackedDomain(hostname) {
    for (const domain of trackedDomains) {
        if (
            hostname === domain ||
            hostname.endsWith("." + domain)
        ) {
            return domain;
        }
    }
    return null;
}