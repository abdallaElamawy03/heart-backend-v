const express = require("express");
const router = express.Router();
const reportsController = require("../controllers/reports");
const verifyJwt = require("../middleware/verifyJwt");

router.use(verifyJwt);

router
  .route("/")
  .get(reportsController.getUserReports)
  .post(reportsController.createReport);

router.route("/stats").get(reportsController.getUserStats);

router
  .route("/:id")
  .get(reportsController.getReport)
  .delete(reportsController.deleteReport);

module.exports = router;
