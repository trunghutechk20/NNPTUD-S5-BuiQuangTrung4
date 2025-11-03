class Response {
  static success(res, data = null, message = 'OK') {
    return res.status(200).json({ success: true, message, data });
  }

  static created(res, data = null, message = 'Created') {
    return res.status(201).json({ success: true, message, data });
  }

  static error(res, status = 500, message = 'Error') {
    return res.status(status).json({ success: false, message });
  }
}

module.exports = Response;
