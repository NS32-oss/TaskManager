const apiResponse = (statusCode, message, data = null, error = null) => {
  return {
    success: statusCode < 400,
    message,
    data,
    error: error || {},
    statusCode,
  };
};

module.exports = apiResponse;
