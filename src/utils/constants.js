// =============================================================
// ✅ constants.js (or rolesAndStatus.constants.js)
// -------------------------------------------------------------
// This file stores ENUMS (constant sets of related values) used 
// across the project — such as User Roles and Task Statuses.
//
// Having these values centralized prevents typos, ensures 
// consistency, and makes it easy to update role or status options 
// in one place without changing multiple files.
// =============================================================


// -----------------------------
// 🧩 USER ROLE ENUM
// -----------------------------
export const UserRolesEnum = {
    ADMIN: "admin",                // Has full system access — can manage all projects and users.
    PROJECT_ADMIN: "project_admin",// Can manage their specific project(s), assign tasks, and add members.
    MEMBER: "member"               // Regular user who works on assigned tasks within a project.
};

/*
    Object.values(UserRolesEnum)
    → Extracts only the values ("admin", "project_admin", "member") from the object.
    This is useful when validating or checking if a given user role is valid.

    Example usage:
      if (!AvailableUserRole.includes(inputRole)) {
          throw new Error("Invalid user role");
      }
*/
export const AvailableUserRole = Object.values(UserRolesEnum);


// -----------------------------
// 🧩 TASK STATUS ENUM
// -----------------------------
export const TaskStatusEnum = {
    TODO: "todo",                  // Task is created but not yet started.
    IN_PROGRESS: "in_progress",    // Task is currently being worked on.
    DONE: "done",                  // Task is completed.
};

/*
    Object.values(TaskStatusEnum)
    → Returns ["todo", "in_progress", "done"]
    This array is helpful for validating incoming data
    (e.g., ensuring task status updates are within valid values).

    Example usage:
      if (!AvailableTaskStatus.includes(newStatus)) {
          throw new Error("Invalid task status");
      }
*/
export const AvailableTaskStatus = Object.values(TaskStatusEnum);


// =============================================================
// 🧠 WHY THIS FILE IS IMPORTANT
// -------------------------------------------------------------
// 1. Prevents typos — using defined constants instead of raw strings.
// 2. Keeps role and status definitions in one place for easy updates.
// 3. Improves readability and maintainability.
// 4. Helps with validation logic across routes, controllers, and DB schemas.
// 5. Makes the code scalable — if you add new roles or statuses later,
//    you only need to change them here.
//
// ✅ Example Usage in Your Code:
//
// import { UserRolesEnum, AvailableUserRole } from "../constants/constants.js";
//
// if (!AvailableUserRole.includes(req.body.role)) {
//     throw new ApiError(400, "Invalid user role");
// }
//
// if (user.role === UserRolesEnum.ADMIN) {
//     // Perform admin-only operation
// }
// =============================================================
