const express = require("express");
const router = express.Router();

let communities = [
  { id: 1, name: "Developers Hub", members: [1, 2] },
];

let users = [
  { id: 1, name: "Alice", role: "Admin" },
  { id: 2, name: "Bob", role: "Member" },
];

router.get("/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const community = communities.find((c) => c.id === id);
  if (!community) {
    return res.status(404).json({ error: "Community not found" });
  }

  const members = community.members.map((mId) =>
    users.find((u) => u.id === mId)
  );

  res.json({ ...community, members });
});

module.exports = router;
