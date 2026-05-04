import express from "express";
import User from "../models/identity.js";
import Role from "../models/role.js";
import Institute from "../models/institute.js";
import Organisation from "../models/organisation.js";
import Department from "../models/department.js";
import Laboratory from "../models/laboratory.js";

const router = express.Router();

const formatDate = (date) => date.toLocaleDateString("en-US");

const createLookupMap = (docs = []) =>
  docs.reduce((map, doc) => map.set(doc._id.toString(), doc), new Map());

const hydrateUsers = (users, lookups) =>
  users.map((userDoc) => {
    const user = userDoc.toObject();
    const toStringId = (id) => (id ? id.toString() : undefined);

    const singleRefs = [
      ["role", lookups.roles],
      ["institute", lookups.institutes],
      ["organisation", lookups.organisations],
    ];

    singleRefs.forEach(([key, map]) => {
      const id = toStringId(user[key]);
      user[key] = id && map.get(id) ? map.get(id) : user[key];
    });

    user.department = (user.department || []).map((deptId) => {
      const id = toStringId(deptId);
      return id && lookups.departments.get(id) ? lookups.departments.get(id) : deptId;
    });

    user.lab = (user.lab || []).map((labId) => {
      const id = toStringId(labId);
      return id && lookups.labs.get(id) ? lookups.labs.get(id) : labId;
    });

    return user;
  });

const fetchLookups = async (users) => {
  const idSets = {
    roles: new Set(),
    institutes: new Set(),
    organisations: new Set(),
    departments: new Set(),
    labs: new Set(),
  };

  users.forEach((user) => {
    if (user.role) idSets.roles.add(user.role.toString());
    if (user.institute) idSets.institutes.add(user.institute.toString());
    if (user.organisation) idSets.organisations.add(user.organisation.toString());
    (user.department || []).forEach((dept) => dept && idSets.departments.add(dept.toString()));
    (user.lab || []).forEach((lab) => lab && idSets.labs.add(lab.toString()));
  });

  const [roles, institutes, organisations, departments, labs] = await Promise.all([
    idSets.roles.size ? Role.find({ _id: { $in: Array.from(idSets.roles) } }) : [],
    idSets.institutes.size ? Institute.find({ _id: { $in: Array.from(idSets.institutes) } }) : [],
    idSets.organisations.size ? Organisation.find({ _id: { $in: Array.from(idSets.organisations) } }) : [],
    idSets.departments.size ? Department.find({ _id: { $in: Array.from(idSets.departments) } }) : [],
    idSets.labs.size ? Laboratory.find({ _id: { $in: Array.from(idSets.labs) } }) : [],
  ]);

  return {
    roles: createLookupMap(roles),
    institutes: createLookupMap(institutes),
    organisations: createLookupMap(organisations),
    departments: createLookupMap(departments),
    labs: createLookupMap(labs),
  };
};

router.get("/", async (req, res) => {
  try {
    const users = await User.find({ isDeleted: false });
    const lookups = await fetchLookups(users);
    res.json(hydrateUsers(users, lookups));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const user = await User.findOne({ _id: req.params.id, isDeleted: false });
    if (!user) return res.status(404).json({ error: "User not found" });
    const lookups = await fetchLookups([user]);
    res.json(hydrateUsers([user], lookups)[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post("/", async (req, res) => {
  try {
    const { firstName, lastName, email, role, institute, organisation, department, lab } = req.body;
    if (!firstName || !lastName || !email || !role || !institute || !organisation || !department || !lab) {
      return res.status(400).json({
        error: "All fields are required: firstName, lastName, email, role, institute, organisation, department, lab (all IDs)",
      });
    }
    const newUser = new User({
      firstName,
      lastName,
      email,
      role,
      institute,
      organisation,
      department,
      lab,
      status: "Active",
      isActive: true,
      isDeleted: false,
    });
    await newUser.save();
    res.status(201).json(newUser);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.put("/:id", async (req, res) => {
  try {
    const { firstName, lastName, role, status, isActive } = req.body;

    const updatedUser = await User.findOneAndUpdate(
      { _id: req.params.id, isDeleted: false },
      { firstName, lastName, role, status, isActive },
      { new: true, runValidators: true }
    );

    if (!updatedUser) {
      return res.status(404).json({ error: "User not found" });
    }

    res.json({
      _id: updatedUser._id,
      firstName: updatedUser.firstName,
      lastName: updatedUser.lastName,
      email: updatedUser.email,
      role: updatedUser.role,
      status: updatedUser.status,
      isActive: updatedUser.isActive,
      organisationName: updatedUser.organisationName,
      department: updatedUser.department,
      lab: updatedUser.lab,
      createdAt: formatDate(updatedUser.createdAt),
    });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const deletedUser = await User.findOneAndUpdate(
      { _id: req.params.id, isDeleted: false },
      { isDeleted: true, isActive: false, status: "Inactive" },
      { new: true }
    );

    if (!deletedUser) {
      return res.status(404).json({ error: "User not found or already deleted" });
    }

    res.json({ message: "User deleted successfully (soft delete applied)" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
