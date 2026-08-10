import fs from "fs";
import path from "path";

import { User } from "../types";

const USERS_FILE = path.join(
  __dirname,
  "users.json"
);

// Create file if it doesn't exist
if (!fs.existsSync(USERS_FILE)) {
  fs.writeFileSync(
    USERS_FILE,
    JSON.stringify([], null, 2)
  );
}

// =========================
// GET ALL USERS
// =========================

export function getUsers(): User[] {
  const data = fs.readFileSync(
    USERS_FILE,
    "utf-8"
  );

  return JSON.parse(data);
}

// =========================
// SAVE USERS
// =========================

export function saveUsers(
  users: User[]
): void {
  fs.writeFileSync(
    USERS_FILE,
    JSON.stringify(users, null, 2)
  );
}

// =========================
// FIND USER BY EMAIL
// =========================

export function findUserByEmail(
  email: string
): User | undefined {
  return getUsers().find(
    (user) => user.email === email
  );
}

// =========================
// FIND USER BY ID
// =========================

export function findUserById(
  id: string
): User | undefined {
  return getUsers().find(
    (user) => user.id === id
  );
}

// =========================
// ADD USER
// =========================

export function addUser(
  user: User
): void {
  const users = getUsers();

  users.push(user);

  saveUsers(users);
}

// =========================
// UPDATE USER
// =========================

export function updateUser(
  updatedUser: User
): void {
  const users = getUsers();

  const index = users.findIndex(
    (user) => user.id === updatedUser.id
  );

  if (index === -1) return;

  users[index] = updatedUser;

  saveUsers(users);
}