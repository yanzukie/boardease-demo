export const members = [
  {
    name: "Clessa Mae O. Ajecia",
    studentId: "2024-01888",
    role: "Part 1 · System, objectives & report layout",
    contribution: "Introduces the system, its objectives, and the report structure",
    chapter: "01",
    initials: "CA",
    color: "mint",
    detail:
      "Introduces BoardEase, explains its objectives, and shows how the project report is organized.",
  },
  {
    name: "Princess Joy D. Dua",
    studentId: "2024-00360",
    role: "Part 2 · ERD & business rules",
    contribution: "Explains the ERD, table links, and business rules",
    chapter: "02",
    initials: "PD",
    color: "peach",
    detail:
      "Walks through the five tables, their relationships, and the rules that keep their details consistent.",
  },
  {
    name: "Diory III P. Lamigo",
    studentId: "2024-00939",
    role: "Part 3A · DDL (SQL items 1–6)",
    contribution: "Creates and changes the database structure",
    chapter: "03",
    initials: "DL",
    color: "blue",
    detail:
      "Creates the database and tables, then demonstrates the requested structure changes in items 1–6.",
  },
  {
    name: "John Paul M. Ravelo",
    studentId: "2024-00748",
    role: "Part 3B · DML & DQL (SQL items 7–19)",
    contribution: "Adds, changes, and searches the sample information",
    chapter: "04",
    initials: "JR",
    color: "yellow",
    detail:
      "Runs the data changes in items 7–9 and the searches and saved view in items 10–19.",
  },
  {
    name: "Yannick D. Tayabas",
    studentId: "2024-00175",
    role: "Part 3D · Stored procedure (SQL item 20)",
    contribution: "Prepares the database demo and shows the saved command",
    chapter: "05",
    initials: "YT",
    color: "violet",
    detail:
      "Prepares the correct demo database, creates the stored procedure, and runs it for a chosen house.",
  },
];

export const entities = [
  {
    name: "users",
    number: "01",
    description: "Owner & admin accounts",
    fields: ["id · PK", "full_name", "email · unique", "role", "referred_by_user_id · FK"],
    color: "mint",
  },
  {
    name: "boarding_houses",
    number: "02",
    description: "Homes and public listings",
    fields: ["id · PK", "house_name", "address", "contact_number", "monthly_status"],
    color: "peach",
  },
  {
    name: "rooms",
    number: "03",
    description: "Room types, rates & spaces",
    fields: ["id · PK", "boarding_house_id · FK", "room_type", "monthly_rate", "available_spaces"],
    color: "blue",
  },
  {
    name: "inquiries",
    number: "04",
    description: "Questions from visitors",
    fields: ["id · PK", "room_id · FK", "visitor_name", "contact_number", "inquiry_status"],
    color: "yellow",
  },
  {
    name: "house_managers",
    number: "05",
    description: "The many-to-many bridge",
    fields: ["id · PK", "user_id · FK", "boarding_house_id · FK", "access_role", "assigned_at"],
    color: "violet",
  },
];

export const sqlChapters = [
  {
    number: "01",
    type: "Make the tables",
    label: "Build the database (DDL)",
    range: "Items 01—06",
    title: "Give the data a home.",
    text: "Create the database and five connected tables. Try adding, changing, and removing a sample field and a temporary practice table.",
    code: "CREATE TABLE rooms (\\n  id INT AUTO_INCREMENT PRIMARY KEY,\\n  boarding_house_id INT NOT NULL,\\n  monthly_rate DECIMAL(10,2) NOT NULL,\\n  available_spaces INT NOT NULL,\\n  FOREIGN KEY (boarding_house_id)\\n    REFERENCES boarding_houses(id),\\n  CHECK (available_spaces >= 0)\\n);",
    color: "mint",
  },
  {
    number: "02",
    type: "Add example details",
    label: "Add and change details (DML)",
    range: "Items 07—09",
    title: "Bring the model to life.",
    text: "Add made-up example details to each table, change a house status, then restore a sample question so the examples stay complete.",
    code: "INSERT INTO rooms\\n  (boarding_house_id, room_type,\\n   monthly_rate, capacity, available_spaces)\\nVALUES\\n  (1, 'bedspace', 1500.00, 4, 2);\\n\\nUPDATE boarding_houses\\nSET monthly_status = 'active'\\nWHERE id = 1;",
    color: "peach",
  },
  {
    number: "03",
    type: "Find answers",
    label: "Search the details (DQL)",
    range: "Items 10—19",
    title: "Ask better questions.",
    text: "Search for rooms by price, put houses in order, count rooms, and compare houses with their rooms. Save a list of rooms with spaces available.",
    code: "SELECT r.room_number, r.room_type,\\n       r.monthly_rate, h.house_name\\nFROM rooms r\\nJOIN boarding_houses h\\n  ON h.id = r.boarding_house_id\\nWHERE r.available_spaces > 0\\nORDER BY r.monthly_rate;",
    color: "blue",
  },
  {
    number: "04",
    type: "Reuse a saved search",
    label: "Saved list and command",
    range: "Item 20",
    title: "One call. One house.",
    text: "Save a command that shows the room types, prices, and open spaces for the house number you choose.",
    code: "CREATE PROCEDURE GetHouseRooms(\\n  IN house_id INT\\n)\\nBEGIN\\n  SELECT room_number, room_type,\\n         monthly_rate, available_spaces\\n  FROM rooms\\n  WHERE boarding_house_id = house_id;\\nEND;\\n\\nCALL GetHouseRooms(1);",
    color: "violet",
  },
];

export const evidenceImages = Array.from({ length: 40 }, (_, index) => {
  const imageNumber = index + 2;
  const itemNumber = Math.floor(index / 2) + 1;
  return {
    src: `/images/report/image${imageNumber}.png`,
    imageNumber,
    itemNumber,
    part: index % 2 === 0 ? "SQL code" : "Query result",
    label: `Item ${String(itemNumber).padStart(2, "0")} · ${index % 2 === 0 ? "SQL code" : "query result"}`,
  };
});

export const boardEaseScreenshots = {
  homePage: { src: "/images/boardease/public-home.png", label: "BoardEase home page" },
  housesPage: { src: "/images/boardease/public-houses.png", label: "BoardEase house listings" },
  mapPage: { src: "/images/boardease/public-map.png", label: "BoardEase nearby houses map" },
  roomsPage: { src: "/images/boardease/public-rooms.png", label: "BoardEase room search and filters" },
  inquiryForm: { src: "/images/boardease/public-inquiry-form.png", label: "BoardEase inquiry form" },
  ownerDashboard: { src: "/images/boardease/owner-dashboard.png", label: "BoardEase owner dashboard" },
  manageHouses: { src: "/images/boardease/manage-houses.png", label: "BoardEase house editing screen" },
  manageRooms: { src: "/images/boardease/manage-rooms.png", label: "BoardEase room editing screen" },
  roomPhotos: { src: "/images/boardease/manage-room-photos.png", label: "BoardEase room photo manager" },
  publicRoomListings: { src: "/images/boardease/public-room-listings.png", label: "BoardEase available room listings" },
};

const reportEvidenceCount = evidenceImages.length + 1;
const boardEaseScreenshotEntries = Object.values(boardEaseScreenshots);
export const phpMyAdminScreenshots = Array.from({ length: 20 }, (_, index) => {
  const itemNumber = String(index + 1).padStart(2, "0");
  return {
    input: {
      src: `/images/phpmyadmin/item-${itemNumber}a-input.png`,
      label: `phpMyAdmin · item ${itemNumber} SQL input`,
      part: "SQL INPUT",
    },
    output: {
      src: `/images/phpmyadmin/item-${itemNumber}b-output.png`,
      label: `phpMyAdmin · item ${itemNumber} result`,
      part: "QUERY OUTPUT",
    },
  };
});

const phpMyAdminImageEntries = phpMyAdminScreenshots.flatMap(({ input, output }) => [input, output]);
const phpMyAdminImageStart = reportEvidenceCount + boardEaseScreenshotEntries.length + 1;
const phpMyAdminImagePair = (itemNumber) => {
  const inputImage = phpMyAdminImageStart + (itemNumber - 1) * 2;
  return [inputImage, inputImage + 1];
};
const phpMyAdminScreenshotPairs = (firstItem, lastItem) =>
  Array.from({ length: lastItem - firstItem + 1 }, (_, index) => {
    const itemNumber = firstItem + index;
    return { label: `ITEM ${String(itemNumber).padStart(2, "0")}`, images: phpMyAdminImagePair(itemNumber) };
  });

export const presentationImages = [
  { src: "/images/report/image1.png", label: "BoardEase Entity Relationship Diagram" },
  ...evidenceImages,
  ...boardEaseScreenshotEntries,
  ...phpMyAdminImageEntries,
];

export const relationships = [
  { from: "boarding_houses", to: "rooms", label: "contains", cardinality: "1 : many" },
  { from: "rooms", to: "inquiries", label: "receives", cardinality: "1 : many" },
  { from: "users", to: "house_managers", label: "manages", cardinality: "1 : many" },
  { from: "boarding_houses", to: "house_managers", label: "managed through", cardinality: "1 : many" },
  { from: "users", to: "users", label: "refers", cardinality: "recursive" },
];

export const demoSlides = [
  {
    title: "Introduce the system and objectives",
    chapter: "PART 1 · SYSTEM & OBJECTIVES",
    duration: "1:15",
    speaker: "Clessa Mae O. Ajecia",
    part: "Part 1 · System, objectives & report layout",
    say: "BoardEase helps students and workers near NEMSU Cantilan find boarding houses, compare available rooms, and contact owners. Our report explains the system, its goals, the database design, and the SQL work.",
    cue: "Cover only the system, its objectives, and the report layout. Princess will explain the diagram next.",
    visual: "intro",
    steps: [
      "Open the BoardEase home page. Say the project name and who it is for: students and workers looking for a place near NEMSU Cantilan.",
      "Explain the problem in one sentence: people have to search in different places to compare rooms and contact owners.",
      "State the objectives: help visitors find houses, check room details, and send a question to an owner.",
      "Open the project report. Point out its system and objectives, ERD and business rules, SQL exercises, and stored procedure sections.",
      "Hand over to Princess and say she will explain how the database tables connect.",
    ],
  },
  {
    title: "See how the tables connect",
    chapter: "PART 2 · ERD & BUSINESS RULES",
    duration: "2:00",
    speaker: "Princess Joy D. Dua",
    part: "Part 2 · ERD and business rules",
    say: "The diagram has five tables. One house can have many rooms, and each room can receive questions. The house_managers table links people who manage houses. A user can also refer another user.",
    cue: "Use simple words as you point: a house has rooms; a room gets questions; people manage houses.",
    visual: "erd",
    steps: [
      "Open Figure 1 in the report and name the five tables: users, boarding_houses, rooms, inquiries, and house_managers.",
      "Point to the ID fields and connecting lines. Explain that IDs identify each row and link related details.",
      "Follow the lines from boarding_houses to rooms, then rooms to inquiries. Explain the one-to-many relationships.",
      "Follow the links through house_managers. Explain how people can manage houses.",
      "Show the business rules: a room must belong to a house, an inquiry must belong to a room, and available spaces cannot exceed room capacity.",
      "Point to users.referred_by_user_id and explain that it records who referred a user. Hand over to Diory for the table-building part.",
    ],
  },
  {
    title: "Create the database tables",
    chapter: "PART 3A · DDL · ITEMS 1–6",
    duration: "1:30",
    speaker: "Diory III P. Lamigo",
    part: "Part 3A · Create and change the tables · items 1–6",
    say: "First, I create the database and its five tables. Then I show how to add, change, and remove a sample column, and how to create and remove a temporary practice table.",
    cue: "Use the example copy only. Some steps change or remove a sample item, so do not repeat them after they have already been done.",
    visual: "ddl",
    steps: [
      "Run item 1 to create and select boardease_it311_evidence, the BoardEase example database. Do not use the original database.",
      "Run item 2 to create the five tables. Show the list: users, boarding_houses, rooms, inquiries, and house_managers.",
      "Run item 3 once to add a sample phone field to users. Show the users columns so everyone can see it.",
      "Run item 4 once to make that field longer. Show the field details to confirm the change.",
      "Run item 5 once to remove the sample field. Show that it is no longer listed.",
      "Run item 6 to make and remove a temporary practice table. Show that it is gone and the five project tables remain.",
    ],
  },
  {
    title: "Add and change example details",
    chapter: "PART 3B · DML · ITEMS 7–9",
    duration: "1:30",
    speaker: "John Paul M. Ravelo",
    part: "Part 3B · Add, update, and remove details · items 7–9",
    say: "I add example details, change a house's status, and briefly remove one visitor question. I show what it looks like before and after each change, then put the question back.",
    cue: "Put inquiry 20 back after showing how it is removed, so the example still ends with all 20 questions.",
    visual: "dml",
    steps: [
      "Run item 7 from the full SQL file in the example database. Show the inserted information and confirm the sample rows were added.",
      "Run item 8. Show Sunrise Dormitory's status before the change, change it to active, and show the new status.",
      "Run item 9. Show inquiry 20, remove it briefly, then restore it and show it is back.",
    ],
  },
  {
    title: "Find answers in the information",
    chapter: "PART 3B · DQL · ITEMS 10–17",
    duration: "2:30",
    speaker: "John Paul M. Ravelo",
    part: "Part 3B · Search and compare · items 10–17",
    say: "For each search, I explain what we want to know, where the information comes from, and what the results tell us—for example, which rooms cost at least ₱3,000.",
    cue: "When combining houses and rooms, one search shows only houses with rooms; another keeps every house, even if it has no room listed.",
    visual: "dql",
    steps: [
      "Run item 10 to show the people listed in the users table. Say what kind of details the table contains.",
      "Run item 11 to find rooms costing 3,000 or more per month. Explain that the price rule filters the results.",
      "Run item 12 to list houses in alphabetical order.",
      "Run item 13 to count all rooms. Say the total shown by the result.",
      "Run item 14 to find houses with two or more rooms. Point to the house IDs and counts.",
      "Run item 15 to show each room beside its house. Explain that the house ID connects the two lists.",
      "Run item 16 to keep every house in the results, even when no matching room is listed.",
      "Run item 17 to find rooms in Sunrise Dormitory: first the database finds the house, then it finds that house's rooms.",
      "For every result, say what you searched for, what information appeared, and what it tells us.",
    ],
  },
  {
    title: "Save and reuse a room list",
    chapter: "PART 3B · DQL · ITEMS 18–19",
    duration: "0:45",
    speaker: "John Paul M. Ravelo",
    part: "Part 3B · Save and use a room list · items 18–19",
    say: "I save a list of rooms that still have open spaces, then use that list to show the matching rooms.",
    cue: "These last two searches are still John's assigned items. Yannick's part starts with stored procedure item 20.",
    visual: "savedView",
    steps: [
      "Run item 18 to save a list that includes only rooms with spaces available. Show the instructions that create the list.",
      "Run item 19 to open the saved list. Point out that rooms with no open spaces are left out, then hand over to Yannick.",
    ],
  },
  {
    title: "Show the stored procedure",
    chapter: "PART 3D · STORED PROCEDURE · ITEM 20",
    duration: "1:15",
    speaker: "Yannick D. Tayabas",
    part: "Part 3D · Stored procedure and demo preparation · item 20",
    say: "I prepare the correct example database, save a command that looks up rooms by house number, and run it for house 1.",
    cue: "Select the BoardEase example database first. Explain that the command accepts a house number and returns that house's rooms.",
    visual: "procedure",
    steps: [
      "Prepare the demo: open phpMyAdmin, select boardease_it311_evidence, and keep SQL item 20 ready to run.",
      "Run item 20 to create GetHouseRooms. Explain that it accepts a house number and looks up that house's rooms.",
      "Run CALL GetHouseRooms(1). Point out the room numbers, monthly prices, and open spaces in the result.",
    ],
  },
  {
    title: "Wrap up & take questions",
    chapter: "TEAM WRAP-UP",
    duration: "0:30",
    speaker: "All members",
    part: "Team wrap-up and questions",
    say: "BoardEase keeps house, room, visitor question, and manager details connected. This helps people find the right information and keeps the example details consistent.",
    cue: "Keep the ending short. If a question is about one part, pass it to the member who presented that part.",
    visual: "closing",
    steps: [
      "Return to the ERD and name the five kinds of information the database keeps.",
      "Give one short takeaway about how the linked tables support BoardEase.",
      "Point to a connection that keeps each room with its house and its questions.",
      "Invite questions. Let the member responsible for that part answer first.",
    ],
  },
];

export const visualScreenshotGroups = {
  intro: [{ label: "BOARDEASE HOME PAGE", images: [reportEvidenceCount + 1] }],
  erd: [{ label: "ERD · FIGURE 1", images: [1] }],
  ddl: phpMyAdminScreenshotPairs(1, 6),
  dml: phpMyAdminScreenshotPairs(7, 9),
  dql: phpMyAdminScreenshotPairs(10, 17),
  savedView: phpMyAdminScreenshotPairs(18, 19),
  procedure: [{ label: "ITEM 20 · STORED PROCEDURE", images: phpMyAdminImagePair(20) }],
  closing: [{ label: "ERD · FIGURE 1", images: [1] }],
};

export const stepGuides = {
  intro: [
    { show: "Show the BoardEase home page.", appScreenshot: "homePage", verify: "The audience knows the system name and who it is for." },
    { show: "Explain the problem the system addresses and who needs it.", appScreenshot: "housesPage", verify: "The problem and intended users are clear." },
    { show: "Show the house and room pages. State that visitors can find a place, check room details, and send a question to an owner.", appScreenshot: "roomsPage", verify: "The system objectives match what the audience sees." },
    { show: "Open the project report and point to its system and objectives, ERD and business rules, SQL exercises, and stored procedure sections.", verify: "The audience understands the report's layout and what each member will present." },
    { show: "Hand over to Princess, who will explain the ERD and business rules.", verify: "The next speaker and their assigned topic are clear." },
  ],
  erd: [
    { show: "Open Figure 1 in the report.", verify: "All five table names can be read: users, boarding_houses, rooms, inquiries, and house_managers." },
    { show: "Point to the ID fields and the lines that connect the tables.", verify: "Explain simply: each row has an ID, and the lines show which details belong together." },
    { show: "Follow the lines from boarding_houses to rooms, then from rooms to inquiries. The inquiry form shows what a visitor asks about a room.", appScreenshot: "inquiryForm", verify: "Say: one house can have many rooms, and one room can receive many questions." },
    { show: "Follow the lines through house_managers.", verify: "Explain that this table shows which people manage which houses." },
    { show: "Read the rule that available spaces cannot be more than room capacity.", verify: "Explain that the database prevents a room from having more open spaces than its total capacity." },
    { show: "Point to users.referred_by_user_id and read the business rules about how the tables connect.", verify: "Explain the referral link, a room's house link, and how the database keeps related records consistent." },
  ],
  ddl: [
    { show: "Open the server-level SQL box and run item 1 to create and select the BoardEase example database.", query: "CREATE DATABASE IF NOT EXISTS boardease_it311_evidence\n  CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci;\nUSE boardease_it311_evidence;", queryLabel: "Copy the example-database setup", verify: "The example database is selected. This keeps the original database safe." },
    { show: "Run the instructions that create the five tables, then show the table list.", query: `USE boardease_it311_evidence;
CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  full_name VARCHAR(100) NOT NULL,
  email VARCHAR(120) NOT NULL UNIQUE,
  role ENUM('admin','owner') NOT NULL,
  referred_by_user_id INT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_users_referrer FOREIGN KEY (referred_by_user_id)
    REFERENCES users(id) ON DELETE SET NULL
) ENGINE=InnoDB;
CREATE TABLE boarding_houses (
  id INT AUTO_INCREMENT PRIMARY KEY,
  house_name VARCHAR(120) NOT NULL,
  address VARCHAR(255) NOT NULL,
  contact_number VARCHAR(30) NOT NULL,
  monthly_status ENUM('active','inactive') NOT NULL DEFAULT 'active'
) ENGINE=InnoDB;
CREATE TABLE rooms (
  id INT AUTO_INCREMENT PRIMARY KEY,
  boarding_house_id INT NOT NULL,
  room_number VARCHAR(30) NOT NULL,
  room_type ENUM('bedspace','shared','solo','studio') NOT NULL,
  monthly_rate DECIMAL(10,2) NOT NULL,
  capacity INT NOT NULL,
  available_spaces INT NOT NULL,
  CONSTRAINT fk_rooms_house FOREIGN KEY (boarding_house_id)
    REFERENCES boarding_houses(id) ON DELETE CASCADE,
  CONSTRAINT chk_room_spaces CHECK (available_spaces >= 0 AND available_spaces <= capacity)
) ENGINE=InnoDB;
CREATE TABLE inquiries (
  id INT AUTO_INCREMENT PRIMARY KEY,
  room_id INT NOT NULL,
  visitor_name VARCHAR(100) NOT NULL,
  contact_number VARCHAR(30) NOT NULL,
  message TEXT NOT NULL,
  inquiry_status ENUM('new','answered','closed') NOT NULL DEFAULT 'new',
  date_sent TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_inquiries_room FOREIGN KEY (room_id)
    REFERENCES rooms(id) ON DELETE CASCADE
) ENGINE=InnoDB;
CREATE TABLE house_managers (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  boarding_house_id INT NOT NULL,
  access_role ENUM('primary_owner','co_owner','manager') NOT NULL DEFAULT 'primary_owner',
  assigned_at DATE NOT NULL,
  CONSTRAINT fk_house_managers_user FOREIGN KEY (user_id)
    REFERENCES users(id) ON DELETE CASCADE,
  CONSTRAINT fk_house_managers_house FOREIGN KEY (boarding_house_id)
    REFERENCES boarding_houses(id) ON DELETE CASCADE,
  CONSTRAINT uq_user_house UNIQUE (user_id, boarding_house_id)
) ENGINE=InnoDB;
SHOW TABLES;`, queryLabel: "Copy the instructions for all five tables", verify: "The list shows users, boarding_houses, rooms, inquiries, and house_managers." },
    { show: "Run item 3 once to add a sample phone field to users. Then show the table fields.", query: "ALTER TABLE users ADD COLUMN phone_secondary VARCHAR(30) NULL;\nDESCRIBE users;", queryLabel: "Copy item 3 instructions", verify: "phone_secondary appears in the list of users fields." },
    { show: "Run item 4 once to make the sample phone field longer. Then show its details.", query: "ALTER TABLE users MODIFY COLUMN phone_secondary VARCHAR(40) NULL;\nSHOW COLUMNS FROM users LIKE 'phone_secondary';", queryLabel: "Copy item 4 instructions", verify: "The phone field now allows up to 40 characters." },
    { show: "Run item 5 once to remove the sample phone field. Then check the field list.", query: "ALTER TABLE users DROP COLUMN phone_secondary;\nSHOW COLUMNS FROM users LIKE 'phone_secondary';", queryLabel: "Copy item 5 instructions", verify: "The check shows no result because the sample field was removed. Use the example copy only." },
    { show: "Make and remove the temporary practice table, then check that it is gone.", query: "CREATE TABLE temp_schema_demo (id INT PRIMARY KEY);\nDROP TABLE temp_schema_demo;\nSHOW TABLES LIKE 'temp_schema_demo';", queryLabel: "Copy item 6 instructions", verify: "The temporary table is gone and the five project tables are still there." },
  ],
  dml: [
    { show: "Run item 7 from the full SQL file in the example database, then check the table counts.", query: "SELECT 'users' AS table_name, COUNT(*) AS record_count FROM users\nUNION ALL SELECT 'boarding_houses', COUNT(*) FROM boarding_houses\nUNION ALL SELECT 'rooms', COUNT(*) FROM rooms\nUNION ALL SELECT 'inquiries', COUNT(*) FROM inquiries\nUNION ALL SELECT 'house_managers', COUNT(*) FROM house_managers;", queryLabel: "Copy the count check", note: "Use the full item 7 script; the report screenshot may show only part of its example rows.", verify: "The five BoardEase tables contain 20, 20, 20, 20, and 25 rows (105 total)." },
    { show: "For item 8, check house 1 before and after the change.", query: "SELECT id, house_name, monthly_status FROM boarding_houses WHERE id = 1;\n\nUPDATE boarding_houses SET monthly_status = 'active' WHERE id = 1;\n\nSELECT id, house_name, monthly_status FROM boarding_houses WHERE id = 1;", queryLabel: "Copy item 8 instructions", verify: "Sunrise Dormitory changes from inactive to active. Do this only in the example database." },
    { show: "For item 9, remove inquiry 20 briefly, restore it, and confirm that it is back.", query: "DELETE FROM inquiries WHERE id = 20;\nINSERT INTO inquiries (id, room_id, visitor_name, contact_number, message, inquiry_status)\nVALUES (20,20,'Tom Garcia','09070000020','Is Wi-Fi included in T2?','answered');\nSELECT id, visitor_name, inquiry_status FROM inquiries WHERE id = 20;", queryLabel: "Copy item 9 instructions", verify: "Inquiry 20 is back, so the example still contains all 20 questions." },
  ],
  dql: [
    { show: "Run item 10 and point to the people listed in the users table.", query: "SELECT * FROM users;", queryLabel: "Copy item 10", verify: "The results show the example people saved in the users table." },
    { show: "Run item 11 to find rooms that cost 3,000 or more per month. You can also show how visitors search for rooms in the app.", appScreenshot: "roomsPage", query: "SELECT * FROM rooms WHERE monthly_rate >= 3000;", queryLabel: "Copy item 11", verify: "Every room shown costs at least 3,000 per month." },
    { show: "Run item 12 to list houses from A to Z. Then show the house listings page.", appScreenshot: "housesPage", query: "SELECT house_name, address FROM boarding_houses ORDER BY house_name ASC;", queryLabel: "Copy item 12", verify: "The house names are in alphabetical order." },
    { show: "Run item 13 to count all rooms.", appScreenshot: "publicRoomListings", query: "SELECT COUNT(*) AS total_rooms FROM rooms;", queryLabel: "Copy item 13", verify: "The result shows the total number of rooms." },
    { show: "Run item 14 to find houses with two or more rooms.", query: "SELECT boarding_house_id, COUNT(*) AS room_count\nFROM rooms\nGROUP BY boarding_house_id\nHAVING COUNT(*) >= 2;", queryLabel: "Copy item 14", verify: "The result lists houses that have at least two rooms." },
    { show: "Run item 15 to show each room beside the house it belongs to. You can also show the room listings.", appScreenshot: "roomsPage", query: "SELECT r.room_number, r.monthly_rate, h.house_name\nFROM rooms r\nINNER JOIN boarding_houses h ON h.id = r.boarding_house_id;", queryLabel: "Copy item 15", verify: "Each room is shown with its matching house name." },
    { show: "Run item 16 to show every house, even one that has no room listed. The map page is another way visitors can find houses.", appScreenshot: "mapPage", query: "SELECT h.house_name, r.room_number\nFROM boarding_houses h\nLEFT JOIN rooms r ON r.boarding_house_id = h.id;", queryLabel: "Copy item 16", verify: "All houses remain in the list. A blank room means no room is linked to that house." },
    { show: "Run item 17 to find the rooms at Sunrise Dormitory.", query: "SELECT room_number, monthly_rate FROM rooms\nWHERE boarding_house_id = (\n  SELECT id FROM boarding_houses WHERE house_name = 'Sunrise Dormitory'\n);", queryLabel: "Copy item 17", verify: "The result shows rooms linked to Sunrise Dormitory." },
    { show: "For every result, say what you wanted to find and what the screen shows.", verify: "Everyone can follow what the search was for and understand the result." },
  ],
  savedView: [
    { show: "Run item 18 to save a list of rooms that still have spaces available.", appScreenshot: "publicRoomListings", query: "CREATE OR REPLACE VIEW boardease_available_rooms_demo AS\nSELECT r.id, r.room_number, r.room_type, r.monthly_rate,\n       r.available_spaces, h.house_name\nFROM rooms r\nJOIN boarding_houses h ON h.id = r.boarding_house_id\nWHERE r.available_spaces > 0;\nSHOW CREATE VIEW boardease_available_rooms_demo;", queryLabel: "Copy item 18", verify: "The saved list includes rooms that still have open spaces." },
    { show: "Run item 19 to open the saved list and explain why full rooms are not shown.", appScreenshot: "publicRoomListings", query: "SELECT * FROM boardease_available_rooms_demo;", queryLabel: "Copy item 19", verify: "The results show only rooms with open spaces. Hand over to Yannick after this step." },
  ],
  procedure: [
    { show: "Before the demo, open phpMyAdmin, select boardease_it311_evidence, and keep item 20 ready.", verify: "The BoardEase example database is selected; do not run the command against another database." },
    { show: "Run item 20 to create GetHouseRooms. Explain that it receives a house number and finds the linked rooms.", query: "DELIMITER //\nCREATE PROCEDURE GetHouseRooms(IN house_id INT)\nBEGIN\n  SELECT r.room_number, r.room_type, r.monthly_rate, r.available_spaces\n  FROM rooms r\n  WHERE r.boarding_house_id = house_id;\nEND //\nDELIMITER ;", queryLabel: "Copy item 20", verify: "The stored procedure is created in the BoardEase example database." },
    { show: "Run the saved command for house 1 and describe the results.", databaseVariant: 1, query: "CALL GetHouseRooms(1);", queryLabel: "Copy the command to show house 1 rooms", verify: "The results show each room, its monthly price, and how many spaces are open." },
  ],
  closing: [
    { show: "Return to the BoardEase home page or the original diagram.", appScreenshot: "homePage", verify: "Everyone can see the app the database helps to support." },
    { show: "Sum up what the tables keep: houses, rooms, questions, users, and managers.", verify: "The main purpose of the five tables is clear." },
    { show: "Point to one line connecting two tables.", verify: "Explain that these links help keep each room with the right house and questions." },
    { show: "Invite questions and pass each question to the member who covered that part.", verify: "Everyone knows who will answer questions about each section." },
  ],
};
