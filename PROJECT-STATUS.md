# UCMS AI — University Edition status

## Included in this upgrade
- One sign-in page with four selectable portals: University Admin, HOD, Staff and Student.
- Login endpoint validates the selected portal against the authenticated account role.
- Separate role-aware dashboard content and navigation.
- Added HOD role to the user schema.
- Admin creates HOD and staff accounts; HOD creates staff only in the HOD's own department; students self-register.
- Student profile fields include Student ID, department, program and semester.
- Complaint records store the submitting student's department.
- HOD complaint lists/reports are scoped to the HOD's department.
- Staff complaint lists/details are restricted to their department and assignment scope.
- Students can access only their own complaints.
- HOD user management is restricted to students/staff in that department.
- Admin retains university-wide complaint and user visibility.
- Removed public demo credentials from the login screen and setup documentation.
- Initial admin credentials are configured privately through `server/.env`; the seed script does not print passwords.
- Seed migrates older complaints to copy the submitting student's department when available.

## First setup
See `SETUP-URDU.md` and `README.md`. Configure a private initial admin email/password and a unique JWT secret in `server/.env` before running `npm run seed`.

## Verification performed
- Node syntax check passed for all server JavaScript files.
- JSX transpile/parser scan passed for all client JSX files.
- Full Vite production build was not run in this environment because npm dependencies could not be downloaded from the package registry. Run `npm run setup` on the Ubuntu machine before testing.
