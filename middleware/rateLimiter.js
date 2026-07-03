const CAPACITY = 10;
const REFILL_RATE = 1; 

const buckets = new Map();

const rateLimiter = (req, res, next) => {

    const userId = req.ip;
    const now = Date.now();

    let bucket = buckets.get(userId);

   
    if (!bucket) {
        bucket = {
            tokens: CAPACITY,
            lastRefill: now
        };
    }

    // Calculate how many seconds have passed
    const elapsedTime = (now - bucket.lastRefill) / 1000;

    // Tokens to add
    const refillTokens = Math.floor(elapsedTime * REFILL_RATE);

    if (refillTokens > 0) {
        bucket.tokens = Math.min(
            CAPACITY,
            bucket.tokens + refillTokens
        );

        bucket.lastRefill = now;
    }

    if (bucket.tokens <= 0) {

        return res.status(429).json({
            success: false,
            message: "Too Many Requests"
        });

    }

    bucket.tokens--;

    buckets.set(userId, bucket);

    res.setHeader("X-RateLimit-Limit", CAPACITY);
    res.setHeader("X-RateLimit-Remaining", bucket.tokens);

    next();

};

module.exports = rateLimiter;