# MongoDB Database Schema for School Management System

## Collections Overview

### 1. Users Collection
```javascript
{
  _id: ObjectId,
  username: String, // unique
  email: String, // unique
  password: String, // hashed
  role: String, // 'admin', 'teacher', 'student', 'parent'
  profile: {
    firstName: String,
    lastName: String,
    dateOfBirth: Date,
    gender: String,
    phone: String,
    address: {
      street: String,
      city: String,
      state: String,
      zipCode: String,
      country: String
    },
    avatar: String, // URL to profile image
  },
  isActive: Boolean,
  lastLogin: Date,
  createdAt: Date,
  updatedAt: Date
}
```

### 2. Schools Collection
```javascript
{
  _id: ObjectId,
  name: String,
  code: String, // unique school identifier
  address: {
    street: String,
    city: String,
    state: String,
    zipCode: String,
    country: String
  },
  contact: {
    phone: String,
    email: String,
    website: String
  },
  settings: {
    academicYearStart: Date,
    academicYearEnd: Date,
    workingDays: [String], // ['Monday', 'Tuesday', ...]
    sessionTimings: {
      startTime: String,
      endTime: String,
      breakTime: String,
      breakDuration: Number
    }
  },
  createdAt: Date,
  updatedAt: Date
}
```

### 3. Classes Collection
```javascript
{
  _id: ObjectId,
  name: String, // "Class 10-A"
  grade: String, // "10"
  section: String, // "A"
  schoolId: ObjectId, // ref: Schools
  classTeacher: ObjectId, // ref: Users (teacher)
  subjects: [ObjectId], // ref: Subjects
  students: [ObjectId], // ref: Users (students)
  capacity: Number,
  room: String,
  academicYear: String,
  isActive: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

### 4. Subjects Collection
```javascript
{
  _id: ObjectId,
  name: String, // "Mathematics"
  code: String, // "MATH101"
  description: String,
  grade: String,
  teacher: ObjectId, // ref: Users (teacher)
  schoolId: ObjectId, // ref: Schools
  credits: Number,
  isActive: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

### 5. Attendance Collection
```javascript
{
  _id: ObjectId,
  student: ObjectId, // ref: Users
  class: ObjectId, // ref: Classes
  subject: ObjectId, // ref: Subjects
  teacher: ObjectId, // ref: Users
  date: Date,
  status: String, // 'present', 'absent', 'late', 'excused'
  timeIn: Date,
  timeOut: Date,
  remarks: String,
  markedBy: ObjectId, // ref: Users (teacher/admin)
  createdAt: Date,
  updatedAt: Date
}
```

### 6. Assignments Collection
```javascript
{
  _id: ObjectId,
  title: String,
  description: String,
  subject: ObjectId, // ref: Subjects
  class: ObjectId, // ref: Classes
  teacher: ObjectId, // ref: Users
  assignedDate: Date,
  dueDate: Date,
  totalMarks: Number,
  attachments: [{
    filename: String,
    url: String,
    size: Number
  }],
  instructions: String,
  isActive: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

### 7. Submissions Collection
```javascript
{
  _id: ObjectId,
  assignment: ObjectId, // ref: Assignments
  student: ObjectId, // ref: Users
  submittedAt: Date,
  isLate: Boolean,
  content: String,
  attachments: [{
    filename: String,
    url: String,
    size: Number
  }],
  grade: {
    marks: Number,
    feedback: String,
    gradedBy: ObjectId, // ref: Users (teacher)
    gradedAt: Date
  },
  status: String, // 'submitted', 'graded', 'returned'
  createdAt: Date,
  updatedAt: Date
}
```

### 8. Grades Collection
```javascript
{
  _id: ObjectId,
  student: ObjectId, // ref: Users
  subject: ObjectId, // ref: Subjects
  class: ObjectId, // ref: Classes
  teacher: ObjectId, // ref: Users
  examType: String, // 'quiz', 'midterm', 'final', 'assignment'
  examName: String,
  marks: Number,
  totalMarks: Number,
  percentage: Number,
  grade: String, // 'A+', 'A', 'B+', etc.
  remarks: String,
  examDate: Date,
  createdAt: Date,
  updatedAt: Date
}
```

### 9. Timetable Collection
```javascript
{
  _id: ObjectId,
  class: ObjectId, // ref: Classes
  day: String, // 'Monday', 'Tuesday', etc.
  periods: [{
    periodNumber: Number,
    subject: ObjectId, // ref: Subjects
    teacher: ObjectId, // ref: Users
    startTime: String, // "09:00"
    endTime: String, // "09:45"
    room: String
  }],
  academicYear: String,
  isActive: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

### 10. Fees Collection
```javascript
{
  _id: ObjectId,
  student: ObjectId, // ref: Users
  academicYear: String,
  feeStructure: {
    tuitionFee: Number,
    labFee: Number,
    libraryFee: Number,
    sportsFee: Number,
    examFee: Number,
    miscFee: Number,
    total: Number
  },
  payments: [{
    amount: Number,
    paymentDate: Date,
    paymentMethod: String, // 'cash', 'card', 'online', 'cheque'
    transactionId: String,
    remarks: String,
    receivedBy: ObjectId // ref: Users (admin)
  }],
  totalPaid: Number,
  balance: Number,
  status: String, // 'pending', 'partial', 'paid', 'overdue'
  dueDate: Date,
  createdAt: Date,
  updatedAt: Date
}
```

### 11. Events Collection
```javascript
{
  _id: ObjectId,
  title: String,
  description: String,
  type: String, // 'academic', 'sports', 'cultural', 'holiday'
  startDate: Date,
  endDate: Date,
  location: String,
  organizer: ObjectId, // ref: Users
  participants: {
    classes: [ObjectId], // ref: Classes
    students: [ObjectId], // ref: Users
    teachers: [ObjectId] // ref: Users
  },
  isPublic: Boolean,
  attachments: [{
    filename: String,
    url: String
  }],
  createdAt: Date,
  updatedAt: Date
}
```

### 12. Messages Collection
```javascript
{
  _id: ObjectId,
  sender: ObjectId, // ref: Users
  recipient: ObjectId, // ref: Users
  subject: String,
  content: String,
  attachments: [{
    filename: String,
    url: String,
    size: Number
  }],
  isRead: Boolean,
  readAt: Date,
  type: String, // 'message', 'announcement', 'notification'
  priority: String, // 'low', 'medium', 'high', 'urgent'
  createdAt: Date,
  updatedAt: Date
}
```

### 13. Parent-Student Relationships Collection
```javascript
{
  _id: ObjectId,
  parent: ObjectId, // ref: Users
  student: ObjectId, // ref: Users
  relationship: String, // 'father', 'mother', 'guardian'
  isPrimary: Boolean,
  canViewGrades: Boolean,
  canViewAttendance: Boolean,
  canCommunicate: Boolean,
  emergencyContact: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

## Indexes for Performance

```javascript
// Users Collection
db.users.createIndex({ "email": 1 }, { unique: true })
db.users.createIndex({ "username": 1 }, { unique: true })
db.users.createIndex({ "role": 1 })

// Attendance Collection
db.attendance.createIndex({ "student": 1, "date": -1 })
db.attendance.createIndex({ "class": 1, "date": -1 })
db.attendance.createIndex({ "date": -1 })

// Grades Collection
db.grades.createIndex({ "student": 1, "subject": 1 })
db.grades.createIndex({ "class": 1, "examDate": -1 })

// Messages Collection
db.messages.createIndex({ "recipient": 1, "createdAt": -1 })
db.messages.createIndex({ "sender": 1, "createdAt": -1 })

// Assignments Collection
db.assignments.createIndex({ "class": 1, "dueDate": -1 })
db.assignments.createIndex({ "teacher": 1, "createdAt": -1 })

// Fees Collection
db.fees.createIndex({ "student": 1, "academicYear": 1 })
db.fees.createIndex({ "status": 1, "dueDate": -1 })
```