// For general global use
const rateLimit = require("express-rate-limit");

const generalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 mins
  max: 200,
  message: "Too many requests from this IP, please try again later.",
});

// For sensitive endpoints like auth
const authLimiter = rateLimit({
  windowMs: 10 * 60 * 1000, // 10 mins
  max: 10, // only 10 attempts allowed
  message: "Too many login/register attempts. Try again in 10 mins.",
});

module.exports = {
  generalLimiter,
  authLimiter
};
