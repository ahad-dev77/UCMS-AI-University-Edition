# UCMS AI — Ubuntu par setup

## Pehli dafa

ZIP extract karke terminal mein project folder open karein:

```bash
cd UCMS-AI
npm run setup
sudo systemctl start mongod
cp server/.env.example server/.env
```

Ab `server/.env` open karein aur:
- `JWT_SECRET` mein unique random secret likhein (kam az kam 32 characters).
- `INITIAL_ADMIN_EMAIL` mein apna private university admin email likhein.
- `INITIAL_ADMIN_PASSWORD` mein strong private password likhein (kam az kam 12 characters).
- MongoDB URI default local URI reh sakta hai.

Admin ka email/password login screen par show nahi hota. Isay public screenshot mein share na karein.

Initial admin aur categories create karne ke liye:

```bash
npm run seed
```

Project run karne ke liye:

```bash
npm run dev
```

Browser mein `http://localhost:5173` open karein.

## Login portals aur accounts

- University Admin: `.env` ke initial admin credentials.
- HOD: Admin dashboard > User Management se create hoga.
- Staff: Admin ya apne department ka HOD create karega.
- Student: Student portal se self-register karega.

Sab users ek hi login page use karte hain. Portal select karna hota hai, phir email aur password. Backend selected portal aur actual account role match karta hai.

## Agli dafa

```bash
sudo systemctl start mongod
cd UCMS-AI
npm run dev
```

Dono frontend aur backend ek hi command se start honge. Band karne ke liye `Ctrl + C`.

## MongoDB

```env
MONGODB_URI=mongodb://127.0.0.1:27017/ucms_ai
```

## AI assistant

Agar AI provider key available ho to sirf `server/.env` mein set karein. API key frontend mein kabhi na rakhein aur screenshot mein share na karein.
