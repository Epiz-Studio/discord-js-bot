const express = require("express"),
  CheckAuth = require("../auth/CheckAuth"),
  { StaffOnly } = require("../auth/StaffOnly"),
  router = express.Router();

router.get("/", CheckAuth, async (req, res) => {
  res.redirect("/selector");
});

router.get("/selector", StaffOnly, async (req, res) => {
  res.render("selector", {
    user: req.userInfos,
    currentURL: `${req.client.config.DASHBOARD.baseURL}/${req.originalUrl}`,
  });
});

module.exports = router;
