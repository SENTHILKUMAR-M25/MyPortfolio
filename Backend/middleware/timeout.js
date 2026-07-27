module.exports = (duration = 30000) => {
  return (req, res, next) => {
    const timeout = setTimeout(() => {
      if (!res.headersSent) {
        res.status(408).json({ error: "Request timeout" });
      }
    }, duration);

    res.on("close", () => clearTimeout(timeout));
    next();
  };
};