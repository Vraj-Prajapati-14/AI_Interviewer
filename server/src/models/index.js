const User = require('./User');
const Interview = require('./Interview');
const Question = require('./Question');
const Subscription = require('./Subscription');

// Define associations
User.hasMany(Interview, {
  foreignKey: 'participantId',
  as: 'interviews'
});

User.hasMany(Interview, {
  foreignKey: 'createdBy',
  as: 'createdInterviews'
});

User.hasMany(Question, {
  foreignKey: 'createdBy',
  as: 'createdQuestions'
});

User.hasOne(Subscription, {
  foreignKey: 'userId',
  as: 'subscription'
});

Interview.belongsTo(User, {
  foreignKey: 'participantId',
  as: 'participant'
});

Interview.belongsTo(User, {
  foreignKey: 'createdBy',
  as: 'creator'
});

Question.belongsTo(User, {
  foreignKey: 'createdBy',
  as: 'creator'
});

Subscription.belongsTo(User, {
  foreignKey: 'userId',
  as: 'user'
});

module.exports = {
  User,
  Interview,
  Question,
  Subscription
};
